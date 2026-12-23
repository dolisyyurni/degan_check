"use server";

import { randomInt, randomUUID } from "node:crypto";
import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "next-sanity";
import { Address } from "@/sanity.types";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { CartItem } from "@/store";

export interface Metadata {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  clerkUserId?: string;
  address?: Address | null;
}

export interface GroupedCartItems {
  product: CartItem["product"];
  quantity: number;
}

export interface QrisCheckoutSession {
  id: string;
  orderNumber: string;
  amount: number;
  uniqueCode: number;
  totalToPay: number;
  currency: "IDR";
  qrisImageUrl: string;
  status: "pending";
  customer: { name: string; email: string; clerkUserId: string };
  address: Address | null | undefined;
  items: { productId: string; name: string; unitPrice: number; quantity: number }[];
}

/**
 * Creates a QRIS checkout instruction without a payment gateway.
 * This is only a pending session: a static QR image cannot confirm that money arrived.
 */
export async function createCheckoutSession(
  items: GroupedCartItems[],
  metadata: Metadata,
): Promise<QrisCheckoutSession> {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  if (!user || !email) throw new Error("Please sign in to check out.");
  if (metadata.customerEmail !== email || (metadata.clerkUserId && metadata.clerkUserId !== user.id)) {
    throw new Error("Customer information does not match the signed-in account.");
  }
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) {
    throw new Error("The cart is empty or invalid.");
  }
  if (!metadata.orderNumber || metadata.orderNumber.length > 100) {
    throw new Error("The order number is invalid.");
  }

  const requested = items.map(({ product, quantity }) => {
    if (!product?._id || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new Error("A product or its quantity is invalid.");
    }
    return { productId: product._id, quantity };
  });
  if (new Set(requested.map((item) => item.productId)).size !== requested.length) {
    throw new Error("The cart contains duplicate products.");
  }

  const sanity = createClient({ projectId, dataset, apiVersion, useCdn: false });
  const [products, address] = await Promise.all([
    sanity.fetch(
    '*[_type == "product" && _id in $ids]{_id,name,price,discount}',
    { ids: requested.map((item) => item.productId) },
    ) as Promise<{ _id: string; name?: string; price?: number; discount?: number }[]>,
    metadata.address?._id
      ? sanity.fetch('*[_type == "address" && _id == $id && email == $email][0]', { id: metadata.address._id, email }) as Promise<Address | null>
      : Promise.resolve(null),
  ]);
  if (metadata.address && !address) throw new Error("The shipping address was not found for this account.");
  if (products.length !== requested.length) throw new Error("One or more products are no longer available.");
  const normalizedItems = requested.map(({ productId, quantity }) => {
    const product = products.find((candidate) => candidate._id === productId);
    if (!product || typeof product.price !== "number" || !Number.isFinite(product.price) || product.price < 0) {
      throw new Error("A product price is invalid.");
    }
    const discount = Math.min(Math.max(product.discount ?? 0, 0), 100);
    const unitPrice = Math.round(product.price * (1 - discount / 100));
    return { productId, name: product.name || "Product", unitPrice, quantity };
  });
  const amount = normalizedItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error("The payment total is invalid.");

  // The suffix helps customers distinguish payments. It is not a payment verification mechanism.
  const uniqueCode = randomInt(1, 1000);
  const configuredQrisUrl = process.env.NEXT_PUBLIC_QRIS_IMAGE_URL?.trim();
  if (!configuredQrisUrl) throw new Error("QRIS image URL is not configured. Set NEXT_PUBLIC_QRIS_IMAGE_URL.");
  let qrisImageUrl: string;
  try {
    const url = new URL(configuredQrisUrl);
    if (url.protocol !== "https:") throw new Error("QRIS image URL must use HTTPS.");
    if (url.hostname === "drive.google.com") {
      const fileId = url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] || url.searchParams.get("id");
      if (!fileId) throw new Error("Google Drive link does not contain a file ID.");
      url.pathname = "/uc";
      url.search = "";
      url.searchParams.set("export", "view");
      url.searchParams.set("id", fileId);
    }
    qrisImageUrl = url.toString();
  } catch {
    throw new Error("The QRIS image URL configuration is invalid.");
  }

  const session: QrisCheckoutSession = {
    id: randomUUID(),
    orderNumber: metadata.orderNumber,
    amount,
    uniqueCode,
    totalToPay: amount + uniqueCode,
    currency: "IDR",
    qrisImageUrl,
    status: "pending",
    customer: { name: user.fullName || metadata.customerName, email, clerkUserId: user.id },
    address,
    items: normalizedItems,
  };

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) throw new Error("Checkout is not configured. Add SANITY_API_WRITE_TOKEN to the server environment.");
  const writeClient = createClient({ projectId, dataset, apiVersion, useCdn: false, token });
  await writeClient.create({
    _type: "order",
    orderId: session.id,
    orderNumber: session.orderNumber,
    clerkUserId: user.id,
    customerName: session.customer.name,
    email,
    products: normalizedItems.map((item) => ({ _key: item.productId, product: { _type: "reference", _ref: item.productId }, quantity: item.quantity })),
    items: normalizedItems.map((item) => ({ productId: item.productId, productName: item.name, price: item.unitPrice, quantity: item.quantity, subtotal: item.unitPrice * item.quantity })),
    totalPrice: session.totalToPay,
    total: session.totalToPay,
    subtotal: amount,
    amountDiscount: 0,
    currency: "IDR",
    status: "pending",
    paymentMethod: "QRIS",
    paymentStatus: "pending",
    orderDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    address: address ? { name: address.name, addressLine1: address.address, city: address.city, subdistrict: address.subdistrict, zip: address.zip } : undefined,
  });
  return session;
}

"use server";

import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import cloudinary from "@/lib/cloudinary";
import { sendAdminNotification } from "@/lib/whatsapp";

export type AddressActionState = {
  status: "idle" | "success" | "error";
  message: string;
  address?: {
    _id: string;
    _type: "address";
    name: string;
    email: string;
    address: string;
    city: string;
    subdistrict: string;
    zip: string;
    default: boolean;
  };
};

export async function createAddress(
  _previousState: AddressActionState,
  formData: FormData,
): Promise<AddressActionState> {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  if (!user || !email) {
    return { status: "error", message: "Please sign in with an email address to add a delivery address." };
  }

  const name = formData.get("name");
  const address = formData.get("address");
  const city = formData.get("city");
  const subdistrict = formData.get("subdistrict");
  const zip = formData.get("zip");
  if ([name, address, city, subdistrict, zip].some((value) => typeof value !== "string")) {
    return { status: "error", message: "Please complete all address fields." };
  }

  const values = [name, address, city, subdistrict, zip].map((value) => (value as string).trim());
  const [cleanName, cleanAddress, cleanCity, cleanSubdistrict, cleanZip] = values;
  if (!cleanName || cleanName.length > 50 || cleanAddress.length < 5 || cleanAddress.length > 100 || !cleanCity || cleanCity.length > 50 || !cleanSubdistrict || !/^\d{5}(-\d{4})?$/.test(cleanZip)) {
    return { status: "error", message: "Please check the address details. The postal code must contain 5 digits." };
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    return { status: "error", message: "Address saving is not configured. Add SANITY_API_WRITE_TOKEN to the server environment." };
  }

  try {
    const writeClient = createClient({ projectId, dataset, apiVersion, useCdn: false, token });
    const created = await writeClient.create({
      _type: "address",
      name: cleanName,
      email,
      address: cleanAddress,
      city: cleanCity,
      subdistrict: cleanSubdistrict,
      zip: cleanZip,
      default: formData.get("default") === "on",
      createdAt: new Date().toISOString(),
    });

    return {
      status: "success",
      message: "Address added successfully.",
      address: {
        _id: created._id,
        _type: "address",
        name: cleanName,
        email,
        address: cleanAddress,
        city: cleanCity,
        subdistrict: cleanSubdistrict,
        zip: cleanZip,
        default: formData.get("default") === "on",
      },
    };
  } catch {
    return { status: "error", message: "Could not save the address. Please try again shortly." };
  }
}

export async function uploadPaymentProof(formData: FormData): Promise<{ success: boolean; message: string }> {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const orderId = formData.get("orderId");
  const file = formData.get("proof");
  if (!user || !email) return { success: false, message: "Silakan masuk kembali sebelum mengirim bukti." };
  if (typeof orderId !== "string" || !orderId || !(file instanceof File)) {
    return { success: false, message: "Pilih gambar bukti pembayaran terlebih dahulu." };
  }
  if (!/^image\/(png|jpeg|webp)$/i.test(file.type) || file.size < 1 || file.size > 5 * 1024 * 1024) {
    return { success: false, message: "Bukti harus berupa PNG, JPG, atau WebP maksimal 5 MB." };
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) return { success: false, message: "Token tulis Sanity belum dikonfigurasi." };
  const sanity = createClient({ projectId, dataset, apiVersion, useCdn: false, token });
  const order = await sanity.fetch(
    '*[_type == "order" && orderId == $orderId && clerkUserId == $userId && paymentMethod == "QRIS"][0]{_id,orderNumber,total,paymentProof,paymentStatus,items[]{productName,quantity}}',
    { orderId, userId: user.id },
  ) as { _id: string; orderNumber?: string; total?: number; paymentProof?: string; paymentStatus?: string; items?: { productName?: string; quantity?: number }[] } | null;
  if (!order) return { success: false, message: "Pesanan tidak ditemukan untuk akun ini." };
  if (order.paymentProof) return { success: false, message: "Bukti pembayaran untuk pesanan ini sudah dikirim." };

  const cloudinaryEnv = [
    process.env.CLOUDINARY_CLOUD_NAME,
    process.env.CLOUDINARY_API_KEY,
    process.env.CLOUDINARY_API_SECRET,
  ];
  if (cloudinaryEnv.some((value) => !value)) {
    return { success: false, message: "Konfigurasi Cloudinary belum lengkap di environment deployment." };
  }

  let uploaded: { secure_url: string };
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    uploaded = await cloudinary.uploader.upload(
      `data:${file.type};base64,${bytes.toString("base64")}`,
      { folder: "degan-check/payment-proofs", public_id: orderId, overwrite: true, resource_type: "image" },
    );
  } catch (error) {
    console.error("Cloudinary payment proof upload failed:", error);
    return { success: false, message: "Cloudinary gagal menerima bukti. Periksa CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, dan CLOUDINARY_API_SECRET di Vercel." };
  }

  try {
    await sanity.patch(order._id).set({
      paymentProof: uploaded.secure_url,
      paymentStatus: "pending_verification",
    }).commit();
  } catch (error) {
    console.error("Sanity payment proof update failed:", error);
    return { success: false, message: "Bukti sudah masuk Cloudinary, tetapi order gagal diperbarui di Sanity. Periksa SANITY_API_WRITE_TOKEN." };
  }

  let notificationMessage = "Bukti tersimpan; notifikasi WhatsApp admin terkirim.";
  try {
      const itemSummary = (order.items ?? [])
        .map((item) => `${item.productName || "Produk"} x${item.quantity || 1}`)
        .join(", ");
      const details = `Menunggu verifikasi. Barang: ${itemSummary || "lihat pesanan"}. Bukti: ${uploaded.secure_url}`;
      await sendAdminNotification({
        orderNumber: order.orderNumber || orderId,
        customerName: user.fullName || user.firstName || "Pelanggan",
        customerPhone: user.phoneNumbers[0]?.phoneNumber || "Tidak dicantumkan",
        total: order.total || 0,
        paymentMethod: "QRIS",
        paymentStatus: details.slice(0, 1024),
      });
  } catch (error) {
    console.error("WhatsApp payment notification failed:", error);
    notificationMessage = "Bukti tersimpan di Cloudinary dan Sanity, tetapi notifikasi WhatsApp gagal dikirim. Periksa env Meta dan status template.";
  }
  return { success: true, message: notificationMessage };
}

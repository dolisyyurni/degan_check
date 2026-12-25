"use client";

import Container from "@/components/Container";
import EmptyCart from "@/components/EmptyCart";
import NoAccess from "@/components/NoAccess";
import PriceFormatter from "@/components/PriceFormatter";
import ProductSideMenu from "@/components/ProductSideMenu";
import QuantityButtons from "@/components/QuantityButtons";
import { Title } from '@/components/ui/text';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Address } from "@/sanity.types";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import useStore from "@/store";
import { useAuth, useUser } from "@clerk/nextjs";
import { ShoppingBag, Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AddressActionState, createAddress, uploadPaymentProof } from "./actions";
import { createCheckoutSession, QrisCheckoutSession } from "@/actions/CreateCheckoutSession";

type CartAddress = Address & { subdistrict?: string };

const CartPage = () => {
  const {
    deleteCartProduct,
    getTotalPrice,
    getItemCount,
    getSubTotalPrice,
    resetCart,
  } = useStore();
  const [loading, setLoading] = useState(false);
  const [checkout, setCheckout] = useState<QrisCheckoutSession | null>(null);
  const [proofUploading, setProofUploading] = useState(false);
  const [proofSent, setProofSent] = useState(false);
  const groupedItems = useStore((state) => state.getGroupedItems());
  const { isSignedIn } = useAuth();
  const { isLoaded: userLoaded, user } = useUser();
  const [addresses, setAddresses] = useState<CartAddress[] | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<CartAddress | null>(null);
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [addressState, addressFormAction, addressPending] = useActionState<AddressActionState, FormData>(
    createAddress,
    { status: "idle", message: "" },
  );

  const fetchAddresses = async (email: string) => {
    setLoading(true);
    try {
      const query = `*[_type=="address" && email == $email] | order(createdAt desc)`;
      const data = (await client.fetch(query, { email })) as CartAddress[];
      setAddresses(data);
      const defaultAddress = data.find((addr) => addr.default);
      if (defaultAddress) {
        setSelectedAddress(defaultAddress);
      } else if (data.length > 0) {
        setSelectedAddress(data[0]); // Optional: select first address if no default
      }
    } catch (error) {
      console.log("Addresses fetching error:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const email = user?.primaryEmailAddress?.emailAddress;
    // Fetching also updates the loading state while synchronizing with the address API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (userLoaded && email) void fetchAddresses(email);
  }, [userLoaded, user?.primaryEmailAddress?.emailAddress]);

  useEffect(() => {
    if (addressState.status === "success" && addressState.address) {
      const newAddress = addressState.address as CartAddress;
      // Action state is the source of truth after the server action completes.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAddresses((current) => [newAddress, ...(current ?? [])]);
      setSelectedAddress(newAddress);
      setAddressDialogOpen(false);
      toast.success(addressState.message);
    } else if (addressState.status === "error") {
      toast.error(addressState.message);
    }
  }, [addressState]);
  const handleResetCart = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset your cart?"
    );
    if (confirmed) {
      resetCart();
      toast.success("Cart reset successfully!");
    }
  };

  const handleCheckout = async () => {
    if (!user?.primaryEmailAddress?.emailAddress || !groupedItems.length) {
      toast.error("Sign in and add products before checkout.");
      return;
    }
    setLoading(true);
    try {
      const session = await createCheckoutSession(groupedItems, {
        orderNumber: `DG-${Date.now()}`,
        customerName: user.fullName || user.firstName || "Customer",
        customerEmail: user.primaryEmailAddress.emailAddress,
        clerkUserId: user.id,
        address: selectedAddress,
      });
      setCheckout(session);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start checkout.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-[60vh] bg-shop_cream pb-56 pt-4 md:pb-14 md:pt-8">
      {isSignedIn ? (
        <Container>
          {groupedItems?.length ? (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-shop_border bg-white p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
                      Your Order
                    </p>
                    <Title>Shopping Cart</Title>
                  </div>
                </div>
                <Button
                  onClick={handleResetCart}
                  variant="destructive"
                  size="default"
                >
                  <Trash className="h-4 w-4" />
                  <span>Empty Cart</span>
                </Button>
              </div>
              <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
                <div className="lg:col-span-2">
                  <div className="divide-y divide-shop_border overflow-hidden rounded-2xl border border-shop_border bg-white shadow-xs">
                    {groupedItems?.map(({ product }) => {
                      const itemCount = getItemCount(product?._id);
                      return (
                        <div
                          key={product?._id}
                          className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                        >
                          <div className="flex flex-1 items-start gap-4">
                            {product?.images?.[0] && (
                              <Link
                                href={`/product/${product?.slug?.current}`}
                                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-shop_border bg-shop_light_bg sm:h-28 sm:w-28"
                              >
                                <Image
                                  src={urlFor(product.images[0]).url()}
                                  alt={product?.name || "Product image"}
                                  width={240}
                                  height={240}
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                              </Link>
                            )}
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                              <Link
                                href={`/product/${product?.slug?.current}`}
                                className="line-clamp-2 text-lg font-bold text-darkColor hover:text-shop_dark_green hover:underline"
                              >
                                {product?.name}
                              </Link>
                              <div className="flex flex-wrap gap-2 text-sm text-lightColor">
                                {product?.variant && (
                                  <span className="rounded-full bg-shop_cream px-2.5 py-0.5 font-semibold capitalize">
                                    {product.variant}
                                  </span>
                                )}
                                {product?.status && (
                                  <span className="rounded-full bg-shop_mint px-2.5 py-0.5 font-semibold capitalize text-shop_dark_green">
                                    {product.status}
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <ProductSideMenu
                                  product={product}
                                  className="relative top-0 right-0"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteCartProduct(product?._id);
                                    toast.success("Product removed from cart");
                                  }}
                                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-sm font-semibold text-red-700 hover:bg-red-100 hoverEffect"
                                >
                                  <Trash className="h-4 w-4" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-4 border-t border-shop_border pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                            <PriceFormatter
                              amount={(product?.price as number) * itemCount}
                              className="text-xl font-extrabold text-shop_dark_green"
                            />
                            <QuantityButtons product={product} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-5">
                  <div className="hidden rounded-2xl border border-shop_border bg-white p-6 shadow-xs md:block">
                    <h2 className="mb-4 text-xl font-extrabold text-shop_dark_green">
                      Order Summary
                    </h2>
                    <div className="space-y-3.5 text-base">
                      <div className="flex items-center justify-between text-lightColor">
                        <span>Subtotal</span>
                        <PriceFormatter
                          amount={getSubTotalPrice()}
                          className="font-semibold text-darkColor"
                        />
                      </div>
                      <div className="flex items-center justify-between text-lightColor">
                        <span>Discount</span>
                        <PriceFormatter
                          amount={getSubTotalPrice() - getTotalPrice()}
                          className="font-semibold text-shop_orange"
                        />
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between text-lg font-extrabold">
                        <span className="text-darkColor">Total</span>
                        <PriceFormatter
                          amount={getTotalPrice()}
                          className="text-2xl font-extrabold text-shop_dark_green"
                        />
                      </div>
                      <Button
                        className="mt-2 w-full"
                        size="lg"
                        disabled={loading}
                        onClick={handleCheckout}
                      >
                        {loading ? "Please wait..." : "Pay with QRIS"}
                      </Button>
                    </div>
                  </div>
                  {userLoaded && (
                    <Card className="rounded-2xl border border-shop_border bg-white shadow-xs">
                      <CardHeader>
                        <CardTitle className="text-xl font-extrabold text-shop_dark_green">
                          Delivery Address
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <RadioGroup
                          value={selectedAddress?._id}
                          className="space-y-3"
                        >
                          {addresses?.map((address) => {
                            const isSelected =
                              selectedAddress?._id === address?._id;
                            return (
                              <div
                                key={address?._id}
                                onClick={() => setSelectedAddress(address)}
                                className={`flex cursor-pointer items-start space-x-3 rounded-xl border p-3.5 hoverEffect ${
                                  isSelected
                                    ? "border-shop_dark_green bg-shop_mint/60 text-shop_dark_green"
                                    : "border-shop_border bg-shop_cream hover:border-shop_light_green/50"
                                }`}
                              >
                                <RadioGroupItem
                                  value={address?._id.toString()}
                                  className="mt-1 h-5 w-5"
                                />
                                <Label
                                  htmlFor={`address-${address?._id}`}
                                  className="grid flex-1 cursor-pointer gap-1"
                                >
                                  <span className="text-base font-bold text-darkColor">
                                    {address?.name}
                                  </span>
                                  <span className="text-sm leading-snug text-lightColor">
                                    {address.address}, {address.city},{" "}
                                    {address.subdistrict ?? address.state}{" "}
                                    {address.zip}
                                  </span>
                                </Label>
                              </div>
                            );
                          })}
                        </RadioGroup>
                        <Dialog
                          open={addressDialogOpen}
                          onOpenChange={setAddressDialogOpen}
                        >
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="mt-4 w-full"
                            onClick={() => setAddressDialogOpen(true)}
                          >
                            Add New Address
                          </Button>
                          <DialogContent className="rounded-2xl border-shop_border bg-white p-6">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-extrabold text-shop_dark_green">
                                Add a New Address
                              </DialogTitle>
                              <DialogDescription className="text-base text-lightColor">
                                Enter your delivery address carefully.
                              </DialogDescription>
                            </DialogHeader>
                            <form action={addressFormAction} className="grid gap-3.5">
                              <Label htmlFor="address-name" className="text-base font-semibold">
                                Address name
                              </Label>
                              <Input
                                id="address-name"
                                name="name"
                                placeholder="Home, Office, etc."
                                maxLength={50}
                                required
                                className="h-12 text-base"
                              />
                              <Label htmlFor="address-street" className="text-base font-semibold">
                                Street address
                              </Label>
                              <Input
                                id="address-street"
                                name="address"
                                placeholder="Street name, house number"
                                minLength={5}
                                maxLength={100}
                                required
                                className="h-12 text-base"
                              />
                              <div className="grid grid-cols-2 gap-3">
                                <div className="grid gap-2">
                                  <Label htmlFor="address-city" className="text-base font-semibold">
                                    City
                                  </Label>
                                  <Input id="address-city" name="city" required className="h-12 text-base" />
                                </div>
                                <div className="grid gap-2">
                                  <Label htmlFor="address-subdistrict" className="text-base font-semibold">
                                    District
                                  </Label>
                                  <Input
                                    id="address-subdistrict"
                                    name="subdistrict"
                                    required
                                    className="h-12 text-base"
                                  />
                                </div>
                              </div>
                              <Label htmlFor="address-zip" className="text-base font-semibold">
                                Postal code
                              </Label>
                              <Input
                                id="address-zip"
                                name="zip"
                                inputMode="numeric"
                                pattern="\d{5}(-\d{4})?"
                                placeholder="12345"
                                required
                                className="h-12 text-base"
                              />
                              <label className="flex items-center gap-2.5 text-base">
                                <input
                                  type="checkbox"
                                  name="default"
                                  className="size-5 accent-shop_dark_green"
                                />
                                Set as my default address
                              </label>
                              <DialogFooter className="gap-2 pt-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => setAddressDialogOpen(false)}
                                >
                                  Cancel
                                </Button>
                                <Button type="submit" disabled={addressPending}>
                                  {addressPending ? "Saving..." : "Save Address"}
                                </Button>
                              </DialogFooter>
                            </form>
                          </DialogContent>
                        </Dialog>
                      </CardContent>
                    </Card>
                  )}
                </div>
                {/* Order summary for mobile view */}
                <div className="fixed bottom-0 left-0 z-40 w-full border-t border-shop_border bg-white/95 p-4 shadow-lg backdrop-blur-md md:hidden">
                  <div className="mx-auto max-w-screen-sm space-y-2.5">
                    <div className="flex items-center justify-between text-base">
                      <span className="font-semibold text-lightColor">
                        Total
                      </span>
                      <PriceFormatter
                        amount={getTotalPrice()}
                        className="text-xl font-extrabold text-shop_dark_green"
                      />
                    </div>
                    <Button
                      className="w-full"
                      size="lg"
                      disabled={loading}
                      onClick={handleCheckout}
                    >
                      {loading ? "Please wait..." : "Pay with QRIS"}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <EmptyCart />
          )}
        </Container>
      ) : (
        <NoAccess />
      )}
      <Dialog
        open={!!checkout}
        onOpenChange={(open) => {
          if (!open) setCheckout(null);
        }}
      >
        <DialogContent className="rounded-2xl border-shop_border bg-white p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold text-shop_dark_green">
              Bayar dengan QRIS
            </DialogTitle>
            <DialogDescription className="text-base text-lightColor">
              Scan QRIS dengan aplikasi pembayaran Anda. Pesanan akan menunggu verifikasi pembayaran.
            </DialogDescription>
          </DialogHeader>
          {checkout && (
            <div className="grid justify-items-center gap-3.5 text-center">
              <img
                src={checkout.qrisImageUrl}
                alt="QRIS untuk pembayaran"
                className="max-h-72 w-auto rounded-2xl border border-shop_border bg-white p-3 shadow-xs"
              />
              <p className="text-xl font-extrabold text-shop_dark_green">
                Total: Rp{checkout.totalToPay.toLocaleString("id-ID")}
              </p>
              <p className="text-sm font-semibold text-lightColor">
                Nomor pesanan: {checkout.orderNumber}
              </p>
              <p className="text-sm text-lightColor">
                Simpan bukti pembayaran. Status pesanan masih menunggu konfirmasi admin.
              </p>
              {!proofSent ? (
                <form
                  className="grid w-full gap-3 text-left"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    if (!checkout) return;
                    const formData = new FormData(event.currentTarget);
                    formData.set("orderId", checkout.id);
                    setProofUploading(true);
                    try {
                      const result = await uploadPaymentProof(formData);
                      if (result.success) setProofSent(true);
                      toast[result.success ? "success" : "error"](result.message);
                    } catch {
                      toast.error("Gagal mengirim bukti pembayaran.");
                    } finally {
                      setProofUploading(false);
                    }
                  }}
                >
                  <Label htmlFor="payment-proof" className="text-base font-semibold">
                    Unggah bukti pembayaran
                  </Label>
                  <Input
                    id="payment-proof"
                    name="proof"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    required
                    className="h-12 pt-2.5 text-base"
                  />
                  <p className="text-sm text-shop_light_text">
                    PNG, JPG, atau WebP; maksimal 5 MB.
                  </p>
                  <Button type="submit" size="lg" disabled={proofUploading}>
                    {proofUploading ? "Mengirim bukti..." : "Kirim bukti ke admin"}
                  </Button>
                </form>
              ) : (
                <p className="rounded-xl bg-shop_mint px-4 py-3 text-base font-bold text-shop_dark_green">
                  Bukti terkirim. Admin akan memverifikasi pembayaran Anda.
                </p>
              )}
            </div>
          )}
          <DialogFooter>
            <Button
              type="button"
              size="lg"
              variant="outline"
              disabled={proofUploading}
              onClick={() => {
                setCheckout(null);
                resetCart();
              }}
            >
              Selesai
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CartPage;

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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
    <div className="bg-gray-50 pb-52 md:pb-10">
      {isSignedIn ? (
        <Container>
          {groupedItems?.length ? (
            <>
              <div className="flex items-center gap-2 py-5">
                <ShoppingBag className="text-darkColor" />
                <Title>Shopping Cart</Title>
              </div>
              <div className="grid lg:grid-cols-3 md:gap-8">
                <div className="lg:col-span-2 rounded-lg">
                  <div className="border bg-white rounded-md">
                    {groupedItems?.map(({ product }) => {
                      const itemCount = getItemCount(product?._id);
                      return (
                        <div
                          key={product?._id}
                          className="border-b p-2.5 last:border-b-0 flex items-center justify-between gap-5"
                        >
                          <div className="flex flex-1 items-start gap-2 h-36 md:h-44">
                            {product?.images && (
                              <Link
                                href={`/product/${product?.slug?.current}`}
                                className="border p-0.5 md:p-1 mr-2 rounded-md
                                 overflow-hidden group"
                              >
                                <Image
                                  src={urlFor(product?.images[0]).url()}
                                  alt="productImage"
                                  width={500}
                                  height={500}
                                  loading="lazy"
                                  className="w-32 md:w-40 h-32 md:h-40 object-cover group-hover:scale-105 hoverEffect"
                                />
                              </Link>
                            )}
                            <div className="h-full flex flex-1 flex-col justify-between py-1">
                              <div className="flex flex-col gap-0.5 md:gap-1.5">
                                <h2 className="text-base font-semibold line-clamp-1">
                                  {product?.name}
                                </h2>
                                <p className="text-sm capitalize">
                                  Variant:{" "}
                                  <span className="font-semibold">
                                    {product?.variant}
                                  </span>
                                </p>
                                <p className="text-sm capitalize">
                                  Status:{" "}
                                  <span className="font-semibold">
                                    {product?.status}
                                  </span>
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <ProductSideMenu
                                        product={product}
                                        className="relative top-0 right-0"
                                      />
                                    </TooltipTrigger>
                                    <TooltipContent className="font-bold">
                                      Add to Favorite
                                    </TooltipContent>
                                  </Tooltip>
                                  <Tooltip>
                                    <TooltipTrigger>
                                      <Trash
                                        onClick={() => {
                                          deleteCartProduct(product?._id);
                                          toast.success(
                                            "Product deleted successfully!"
                                          );
                                        }}
                                        className="w-4 h-4 md:w-5 md:h-5 mr-1 text-gray-500 hover:text-red-600 hoverEffect"
                                      />
                                    </TooltipTrigger>
                                    <TooltipContent className="font-bold bg-red-600">
                                      Delete product
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start justify-between h-36 md:h-44 p-0.5 md:p-1">
                            <PriceFormatter
                              amount={(product?.price as number) * itemCount}
                              className="font-bold text-lg"
                            />
                            <QuantityButtons product={product} />
                          </div>
                        </div>
                      );
                    })}
                    <Button
                      onClick={handleResetCart}
                      className="m-5 font-semibold"
                      variant="destructive"
                    >
                      Reset Cart
                    </Button>
                  </div>
                </div>
                <div>
                  <div className="lg:col-span-1">
                    <div className="hidden md:inline-block w-full bg-white p-6 rounded-lg border">
                      <h2 className="text-xl font-semibold mb-4">
                        Order Summary
                      </h2>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>SubTotal</span>
                          <PriceFormatter amount={getSubTotalPrice()} />
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Discount</span>
                          <PriceFormatter
                            amount={getSubTotalPrice() - getTotalPrice()}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between font-semibold text-lg">
                          <span>Total</span>
                          <PriceFormatter
                            amount={getTotalPrice()}
                            className="text-lg font-bold text-black"
                          />
                        </div>
                        <Button
                          className="w-full rounded-full font-semibold tracking-wide hoverEffect"
                          size="lg"
                          disabled={loading}
                          onClick={handleCheckout}
                        >
                          {loading ? "Please wait..." : "Proceed to Checkout"}
                        </Button>
                      </div>
                    </div>
                    {userLoaded && (
                      <div className="bg-white rounded-md mt-5">
                        <Card>
                          <CardHeader>
                            <CardTitle>Delivery Address</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <RadioGroup
                              value={selectedAddress?._id}
                            >
                              {addresses?.map((address) => (
                                <div
                                  key={address?._id}
                                  onClick={() => setSelectedAddress(address)}
                                  className={`flex items-center space-x-2 mb-4 cursor-pointer ${selectedAddress?._id === address?._id && "text-shop_dark_green"}`}
                                >
                                  <RadioGroupItem
                                    value={address?._id.toString()}
                                  />
                                  <Label
                                    htmlFor={`address-${address?._id}`}
                                    className="grid gap-1.5 flex-1"
                                  >
                                    <span className="font-semibold">
                                      {address?.name}
                                    </span>
                                    <span className="text-sm text-black/60">
                                      {address.address}, {address.city},{" "}
                                      {address.subdistrict ?? address.state} {address.zip}
                                    </span>
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            <Dialog open={addressDialogOpen} onOpenChange={setAddressDialogOpen}>
                              <Button
                                type="button"
                                variant="outline"
                                className="w-full mt-4"
                                onClick={() => setAddressDialogOpen(true)}
                              >
                                Add New Address
                              </Button>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Add a New Address</DialogTitle>
                                  <DialogDescription>Enter your delivery address.</DialogDescription>
                                </DialogHeader>
                                <form action={addressFormAction} className="grid gap-3">
                                  <Label htmlFor="address-name">Address name</Label>
                                  <Input id="address-name" name="name" placeholder="Home, Office, etc." maxLength={50} required />
                                  <Label htmlFor="address-street">Street address</Label>
                                  <Input id="address-street" name="address" placeholder="Street name, house number, apartment" minLength={5} maxLength={100} required />
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-2">
                                      <Label htmlFor="address-city">City</Label>
                                      <Input id="address-city" name="city" required />
                                    </div>
                                    <div className="grid gap-2">
                                      <Label htmlFor="address-subdistrict">District</Label>
                                      <Input id="address-subdistrict" name="subdistrict" required />
                                    </div>
                                  </div>
                                  <Label htmlFor="address-zip">Postal code</Label>
                                  <Input id="address-zip" name="zip" inputMode="numeric" pattern="\d{5}(-\d{4})?" placeholder="12345" required />
                                  <label className="flex items-center gap-2 text-sm">
                                    <input type="checkbox" name="default" className="size-4 accent-green-700" />
                                    Set as my default address
                                  </label>
                                  <DialogFooter>
                                    <Button type="button" variant="outline" onClick={() => setAddressDialogOpen(false)}>
                                      Cancel
                                    </Button>
                                    <Button type="submit" disabled={addressPending}>
                                      {addressPending ? "Saving..." : "Save address"}
                                    </Button>
                                  </DialogFooter>
                                </form>
                              </DialogContent>
                            </Dialog>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </div>
                </div>
                {/* Order summary for mobile view */}
                <div className="md:hidden fixed bottom-0 left-0 w-full bg-white pt-2">
                  <div className="bg-white p-4 rounded-lg border mx-4">
                    <h2>Order Summary</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>SubTotal</span>
                        <PriceFormatter amount={getSubTotalPrice()} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Discount</span>
                        <PriceFormatter
                          amount={getSubTotalPrice() - getTotalPrice()}
                        />
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between font-semibold text-lg">
                        <span>Total</span>
                        <PriceFormatter
                          amount={getTotalPrice()}
                          className="text-lg font-bold text-black"
                        />
                      </div>
                      <Button
                        className="w-full rounded-full font-semibold tracking-wide hoverEffect"
                        size="lg"
                        disabled={loading}
                        onClick={handleCheckout}
                      >
                        {loading ? "Please wait..." : "Proceed to Checkout"}
                      </Button>
                    </div>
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
      <Dialog open={!!checkout} onOpenChange={(open) => { if (!open) setCheckout(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bayar dengan QRIS</DialogTitle>
            <DialogDescription>Scan QRIS dengan aplikasi pembayaran Anda. Pesanan akan menunggu verifikasi pembayaran.</DialogDescription>
          </DialogHeader>
          {checkout && <div className="grid justify-items-center gap-3 text-center">
            <img src={checkout.qrisImageUrl} alt="QRIS untuk pembayaran" className="max-h-72 w-auto rounded border bg-white p-2" />
            <p className="font-semibold">Total: Rp{checkout.totalToPay.toLocaleString("id-ID")}</p>
            <p className="text-sm text-muted-foreground">Nomor pesanan: {checkout.orderNumber}</p>
            <p className="text-sm">Simpan bukti pembayaran. Status pesanan masih menunggu konfirmasi admin.</p>
            {!proofSent ? <form className="grid w-full gap-3 text-left" onSubmit={async (event) => {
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
            }}>
              <Label htmlFor="payment-proof">Unggah bukti pembayaran</Label>
              <Input id="payment-proof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" required />
              <p className="text-xs text-muted-foreground">PNG, JPG, atau WebP; maksimal 5 MB.</p>
              <Button type="submit" disabled={proofUploading}>{proofUploading ? "Mengirim bukti..." : "Kirim bukti ke admin"}</Button>
            </form> : <p className="text-sm font-medium text-green-700">Bukti terkirim. Admin akan memverifikasi pembayaran Anda.</p>}
          </div>}
          <DialogFooter><Button type="button" disabled={proofUploading} onClick={() => { setCheckout(null); resetCart(); }}>Selesai</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CartPage;

"use client";

import useStore from "@/store";
import { useState } from "react";
import Container from "./Container";
import { ArrowRight, Heart, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { Product } from "@/sanity.types";
import toast from "react-hot-toast";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import PriceFormatter from "./PriceFormatter";
import AddToCartButton from "./AddToCartButton";
import { Title } from "./ui/text";

const WishListProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState(7);
  const { favorites, removeFavorite, resetFavorite } = useStore();
  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 5, favorites.length));
  };

  const handleResetWishlist = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to remove all saved items?"
    );
    if (confirmReset) {
      resetFavorite();
      toast.success("Saved items cleared");
    }
  };

  return (
    <Container className="py-8 md:py-12">
      {favorites.length > 0 ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-shop_border bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
                Saved Favorites
              </p>
              <Title>Your Saved Items ({favorites.length})</Title>
            </div>

            <Button
              onClick={handleResetWishlist}
              variant="destructive"
              size="default"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear All</span>
            </Button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-shop_border bg-white shadow-xs">
            <table className="w-full border-collapse">
              <thead className="border-b border-shop_border bg-shop_cream">
                <tr className="text-sm font-bold text-shop_dark_green">
                  <th className="p-4 text-left">Product</th>
                  <th className="hidden p-4 text-left md:table-cell">Type</th>
                  <th className="hidden p-4 text-left md:table-cell">Stock</th>
                  <th className="p-4 text-left">Price</th>
                  <th className="p-4 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-shop_border">
                {favorites
                  .slice(0, visibleProducts)
                  .map((product: Product) => {
                    const inStock = (product?.stock as number) > 0;
                    return (
                      <tr key={product._id} className="hover:bg-shop_cream/50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {product?.images?.[0] && (
                              <Link
                                href={`/product/${product?.slug?.current}`}
                                className="hidden h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-shop_border bg-white md:inline-flex"
                              >
                                <Image
                                  src={urlFor(product.images[0]).url()}
                                  alt={product?.name || "Saved product"}
                                  width={80}
                                  height={80}
                                  className="h-full w-full object-cover"
                                />
                              </Link>
                            )}
                            <div className="space-y-1">
                              <Link
                                href={`/product/${product?.slug?.current}`}
                                className="line-clamp-2 text-base font-bold text-darkColor hover:text-shop_dark_green hover:underline"
                              >
                                {product?.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => {
                                  removeFavorite(product._id);
                                  toast.success("Removed from saved items");
                                }}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:underline"
                              >
                                <Trash2 className="h-4 w-4" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="hidden p-4 text-base capitalize text-lightColor md:table-cell">
                          {product?.variant || "—"}
                        </td>
                        <td className="hidden p-4 md:table-cell">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                              inStock
                                ? "bg-shop_mint text-shop_dark_green"
                                : "border border-red-200 bg-red-50 text-red-700"
                            }`}
                          >
                            {inStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </td>
                        <td className="p-4">
                          <PriceFormatter
                            amount={product?.price}
                            className="text-base font-bold text-shop_dark_green"
                          />
                        </td>
                        <td className="min-w-44 p-4">
                          <AddToCartButton product={product} className="w-full" />
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-3">
            {visibleProducts < favorites.length && (
              <Button variant="outline" size="lg" onClick={loadMore}>
                Show More
              </Button>
            )}
            {visibleProducts > 10 && (
              <Button
                onClick={() => setVisibleProducts(10)}
                variant="outline"
                size="lg"
              >
                Show Less
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center space-y-5 rounded-3xl border border-shop_border bg-white px-6 py-14 text-center shadow-xs">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-shop_mint text-shop_dark_green">
            <Heart className="h-8 w-8" />
          </span>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-darkColor">
              No saved items yet
            </h2>
            <p className="text-base text-lightColor">
              Tap the heart icon on any product to save it here for easy ordering later.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/shop">
              <span>Browse Products</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      )}
    </Container>
  );
};

export default WishListProducts;

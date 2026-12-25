"use client";
import { Product } from "@/sanity.types";
import { Heart } from "lucide-react";
import Link from "next/link";
import React from "react";
import useStore from "@/store";

const FavoriteButton = ({
  showProduct = false,
}: {
  showProduct?: boolean;
  product?: Product | null | undefined;
}) => {
  const favoriteCount = useStore((state) => state.favorites.length);

  return (
    <>
      {!showProduct ? (
        <Link
          href="/wishlist"
          aria-label={`Saved items, ${favoriteCount}`}
          className="group relative inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-shop_cream px-2.5 sm:px-3 text-sm font-semibold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hover:text-shop_dark_green hoverEffect"
        >
          <Heart className="h-5 w-5 shrink-0" />
          <span className="hidden lg:inline">Saved</span>
          <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-shop_dark_green px-1 text-[11px] font-bold text-white shadow-sm">
            {favoriteCount}
          </span>
        </Link>
      ) : (
        <button
          type="button"
          className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-shop_border bg-white text-shop_dark_green hover:border-shop_light_green hover:bg-shop_mint hoverEffect"
        >
          <Heart className="h-5 w-5" />
        </button>
      )}
    </>
  );
};

export default FavoriteButton;

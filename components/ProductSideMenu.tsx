"use client";
import { cn } from "@/lib/utils";
import { Product } from "@/sanity.types";
import useStore from "@/store";
import { Heart } from "lucide-react";
import type { MouseEvent } from "react";
import toast from "react-hot-toast";

const ProductSideMenu = ({
  product,
  className,
  inline = false,
}: {
  product: Product;
  className?: string;
  inline?: boolean;
}) => {
  const existingProduct = useStore((state) =>
    state.favorites.some((item) => item._id === product._id)
  );
  const addFavorite = useStore((state) => state.addFavorite);

  const handleFavorite = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (product?._id) {
      await addFavorite(product);
      toast.success(
        existingProduct
          ? "Removed from saved items"
          : "Added to saved items!"
      );
    }
  };

  return (
    <div
      className={cn(
        inline ? "shrink-0" : "absolute right-3 top-3 z-10",
        className
      )}
    >
      <button
        type="button"
        onClick={handleFavorite}
        aria-label={
          existingProduct ? "Remove from saved items" : "Save item"
        }
        aria-pressed={existingProduct}
        className={cn(
          inline
            ? "inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 px-4 text-sm font-bold hoverEffect"
            : "inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm hoverEffect",
          existingProduct
            ? "border-shop_dark_green bg-shop_dark_green text-white"
            : "border-shop_border bg-white/95 text-darkColor hover:border-shop_dark_green hover:bg-shop_mint hover:text-shop_dark_green"
        )}
      >
        <Heart
          size={inline ? 20 : 18}
          fill={existingProduct ? "currentColor" : "none"}
        />
        {inline && <span>{existingProduct ? "Saved" : "Save"}</span>}
      </button>
    </div>
  );
};

export default ProductSideMenu;

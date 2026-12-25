"use client";
import { Product } from "@/sanity.types";
import React from "react";
import { Button } from "./ui/button";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import useStore from "@/store";
import toast from "react-hot-toast";
import PriceFormatter from "./PriceFormatter";
import QuantityButtons from "./QuantityButtons";

interface Props {
  product: Product;
  className?: string;
}

const AddToCartButton = ({ product, className }: Props) => {
  const itemCount = useStore(
    (state) =>
      state.items.find((item) => item.product._id === product._id)?.quantity ??
      0
  );
  const addItem = useStore((state) => state.addItem);
  const isOutOfStock = product?.stock === 0;

  const handleAddToCart = () => {
    if ((product?.stock as number) > itemCount) {
      addItem(product);
      toast.success(`${product?.name} added to cart!`);
    } else {
      toast.error("Cannot add more than available stock.");
    }
  };

  return (
    <div className="w-full">
      {itemCount ? (
        <div className="w-full space-y-2 rounded-xl border border-shop_light_green/40 bg-shop_mint/60 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-shop_dark_green">
              In cart
            </span>
            <QuantityButtons product={product} />
          </div>
          <div className="flex items-center justify-between border-t border-shop_dark_green/15 pt-1.5 text-sm">
            <span className="font-medium text-lightColor">Subtotal</span>
            <PriceFormatter
              amount={product?.price ? product.price * itemCount : 0}
              className="text-sm font-bold text-shop_dark_green"
            />
          </div>
        </div>
      ) : (
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          size="lg"
          className={cn(
            "w-full rounded-xl bg-shop_dark_green text-base font-bold text-white shadow-sm hover:bg-shop_light_green hoverEffect",
            className
          )}
        >
          <ShoppingBag className="h-5 w-5" />
          <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
        </Button>
      )}
    </div>
  );
};

export default AddToCartButton;

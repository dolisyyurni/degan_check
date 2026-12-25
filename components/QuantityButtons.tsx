import { Product } from "@/sanity.types";
import useStore from "@/store";
import { Minus, Plus } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import toast from "react-hot-toast";

interface Props {
  product: Product;
  className?: string;
}

const QuantityButtons = ({ product, className }: Props) => {
  const itemCount = useStore(
    (state) =>
      state.items.find((item) => item.product._id === product._id)?.quantity ??
      0
  );
  const addItem = useStore((state) => state.addItem);
  const removeItem = useStore((state) => state.removeItem);
  const isOutOfStock = product?.stock === 0;

  const handleRemoveProduct = () => {
    removeItem(product?._id);
    if (itemCount > 1) {
      toast.success("Quantity decreased");
    } else {
      toast.success(`${product?.name} removed from cart`);
    }
  };

  const handleAddToCart = () => {
    if ((product?.stock as number) > itemCount) {
      addItem(product);
      toast.success("Quantity increased");
    } else {
      toast.error("Cannot add more than available stock");
    }
  };

  return (
    <div className={cn("flex items-center gap-2 text-base", className)}>
      <Button
        type="button"
        onClick={handleRemoveProduct}
        variant="outline"
        size="icon-sm"
        aria-label="Decrease quantity"
        disabled={itemCount === 0 || isOutOfStock}
        className="h-9 w-9 rounded-lg border-shop_dark_green/30 bg-white text-shop_dark_green hover:bg-shop_dark_green hover:text-white"
      >
        <Minus className="h-4 w-4" />
      </Button>

      <span
        aria-live="polite"
        className="min-w-7 text-center text-base font-bold tabular-nums text-darkColor"
      >
        {itemCount}
      </span>

      <Button
        type="button"
        onClick={handleAddToCart}
        variant="outline"
        size="icon-sm"
        aria-label="Increase quantity"
        disabled={isOutOfStock}
        className="h-9 w-9 rounded-lg border-shop_dark_green/30 bg-white text-shop_dark_green hover:bg-shop_dark_green hover:text-white"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default QuantityButtons;

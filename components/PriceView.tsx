import React from "react";
import PriceFormatter from "./PriceFormatter";
import { cn } from "@/lib/utils";

interface Props {
  price: number | undefined;
  discount: number | undefined;
  className?: string;
}

const PriceView = ({ price, discount, className }: Props) => {
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <PriceFormatter
        amount={price}
        className={cn("text-lg font-extrabold text-shop_dark_green", className)}
      />
      {price && discount ? (
        <PriceFormatter
          amount={price + (discount * price) / 100}
          className="text-sm font-medium line-through text-shop_lighter_text"
        />
      ) : null}
    </div>
  );
};

export default PriceView;
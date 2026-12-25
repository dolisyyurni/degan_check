"use client";

import useStore from "@/store";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import React from "react";

const CartIcon = () => {
  const itemCount = useStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  return (
    <Link
      href="/cart"
      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-shop_dark_green/20 bg-shop_mint text-shop_dark_green hover:border-shop_dark_green hover:bg-shop_dark_green hover:text-white hoverEffect"
      aria-label={`Cart, ${itemCount} items`}
    >
      <ShoppingBag className="h-5 w-5 shrink-0" />
      <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-shop_dark_green px-1 text-[11px] font-bold text-white shadow-sm">
        {itemCount}
      </span>
    </Link>
  );
};

export default CartIcon;

"use client";
import { ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import emptyCart from "@/images/emptyCart.png";
import Image from "next/image";

export default function EmptyCart() {
  return (
    <div className="flex items-center justify-center py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-lg space-y-6 rounded-3xl border border-shop_border bg-white p-8 text-center shadow-sm sm:p-10"
      >
        <div className="relative mx-auto h-44 w-44">
          <Image
            src={emptyCart}
            alt="Empty shopping cart"
            fill
            style={{ objectFit: "contain" }}
          />
          <span className="absolute -top-2 -right-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-shop_dark_green text-white shadow-md">
            <ShoppingCart size={20} />
          </span>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-extrabold text-darkColor sm:text-3xl">
            Your cart is empty
          </h2>
          <p className="text-base leading-relaxed text-lightColor">
            You haven&apos;t added any fresh drinks or snacks yet. Explore our
            menu to find something refreshing.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-shop_dark_green px-6 text-base font-bold text-white shadow-sm hover:bg-shop_light_green hoverEffect"
        >
          <span>Browse Products</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </motion.div>
    </div>
  );
}

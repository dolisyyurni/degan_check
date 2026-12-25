"use client";
import { categoriesData, productType } from "@/constants/data";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

const SearchBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Browse categories"
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-shop_cream px-2.5 sm:px-3 text-sm font-semibold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hover:text-shop_dark_green hoverEffect"
      >
        <Search className="h-5 w-5 shrink-0" />
        <span className="hidden lg:inline">Browse</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg rounded-2xl border-shop_border bg-white p-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-shop_dark_green">
              <LayoutGrid className="h-6 w-6 text-shop_light_green" />
              Find What You Like
            </DialogTitle>
            <DialogDescription className="text-base text-lightColor">
              Choose a menu category below to view available products.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-5">
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between rounded-xl bg-shop_dark_green px-5 py-3 text-base font-bold text-white shadow-sm hover:bg-shop_light_green hoverEffect"
            >
              <span>View All Products</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <div>
              <p className="mb-2.5 text-sm font-bold uppercase tracking-wider text-shop_light_text">
                By Type
              </p>
              <div className="grid grid-cols-2 gap-3">
                {productType.map((type) => (
                  <Link
                    key={type.link}
                    href="/shop"
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-center rounded-xl border border-shop_border bg-shop_cream px-4 py-2.5 text-base font-semibold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hover:text-shop_dark_green hoverEffect"
                  >
                    {type.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-bold uppercase tracking-wider text-shop_light_text">
                Popular Categories
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {categoriesData.map((category) => (
                  <Link
                    key={category.link}
                    href={`/category/${category.link}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-xl border border-shop_border bg-white px-4 py-2.5 text-base font-semibold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hover:text-shop_dark_green hoverEffect"
                  >
                    <span>{category.title}</span>
                    <ArrowRight className="h-4 w-4 text-shop_light_green" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SearchBar;
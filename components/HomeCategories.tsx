import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Title } from "./ui/text";
import { Category } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";

const HomeCategories = ({ categories }: { categories: Category[] }) => {
  return (
    <div className="rounded-3xl border border-shop_border bg-white p-6 shadow-xs sm:p-8 lg:p-10">
      <div className="flex flex-col gap-3 border-b border-shop_border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
            Explore by Category
          </p>
          <Title>
            <span id="popular-categories-heading">Popular Categories</span>
          </Title>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-base font-bold text-shop_dark_green hover:text-shop_light_green hover:underline underline-offset-4 hoverEffect"
        >
          <span>View all categories</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories?.map((category) => (
          <Link
            key={category?._id}
            href={`/category/${category?.slug?.current}`}
            className="group flex items-center gap-4 rounded-2xl border border-shop_border bg-shop_cream p-4 hover:border-shop_light_green hover:bg-shop_mint/70 hover:shadow-sm hoverEffect"
          >
            {category?.image && (
              <div className="h-22 w-22 shrink-0 overflow-hidden rounded-xl border border-shop_border bg-white p-1">
                <Image
                  src={urlFor(category.image).url()}
                  alt={category?.title || "Category"}
                  width={200}
                  height={200}
                  className="h-full w-full rounded-lg object-cover object-center group-hover:scale-105 hoverEffect"
                />
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-1">
              <h3 className="truncate text-lg font-bold text-darkColor group-hover:text-shop_dark_green">
                {category?.title}
              </h3>
              <p className="text-sm sm:text-base text-lightColor">
                <span className="font-bold text-shop_dark_green">
                  {category?.productCount ?? 0}
                </span>{" "}
                items available
              </p>
            </div>

            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-shop_dark_green border border-shop_border group-hover:border-shop_dark_green group-hover:bg-shop_dark_green group-hover:text-white hoverEffect">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeCategories;

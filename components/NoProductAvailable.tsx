"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { PackageSearch } from "lucide-react";
import Link from "next/link";

const NoProductAvailable = ({
  selectedTab,
  className,
}: {
  selectedTab?: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex min-h-80 w-full flex-col items-center justify-center space-y-4 rounded-2xl border border-shop_border bg-white px-6 py-12 text-center shadow-xs",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-shop_mint text-shop_dark_green"
      >
        <PackageSearch className="h-8 w-8" />
      </motion.div>

      <h2 className="text-2xl font-bold text-darkColor">
        No Products Found
      </h2>

      <p className="max-w-md text-base leading-relaxed text-lightColor">
        {selectedTab ? (
          <>
            There are no products available for{" "}
            <span className="font-bold text-shop_dark_green">
              {selectedTab}
            </span>{" "}
            right now. Please try another category or check back soon.
          </>
        ) : (
          "No products match your selected filter right now. Try clearing the filters to see everything available."
        )}
      </p>

      <Link
        href="/shop"
        className="mt-2 inline-flex h-11 items-center rounded-xl bg-shop_dark_green px-5 text-base font-bold text-white hover:bg-shop_light_green hoverEffect"
      >
        View All Products
      </Link>
    </div>
  );
};

export default NoProductAvailable;
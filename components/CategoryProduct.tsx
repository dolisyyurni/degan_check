"use client";
import { Category, Product } from "@/sanity.types";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import { AnimatePresence, motion } from "motion/react";
import { Loader2 } from "lucide-react";
import NoProductAvailable from "./NoProductAvailable";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";

interface Props {
  categories: Category[];
  slug: string;
}

const CategoryProduct = ({ categories, slug }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleCategoryChange = (newSlug: string) => {
    if (newSlug === slug) return;
    router.push(`/category/${newSlug}`, { scroll: false });
  };

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const query = `
          *[_type == "product" && references(*[_type == "category" && slug.current == $categorySlug]._id)] | order(name asc) {
            ..., "category": category[]->title
          }`;
        const data = await client.fetch<Product[]>(query, {
          categorySlug: slug,
        });
        if (!cancelled) setProducts(data ?? []);
      } catch (error) {
        console.error("Error fetching products:", error);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void fetchProducts();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <div className="grid gap-6 py-6 md:grid-cols-[240px_1fr] md:items-start">
      <div className="overflow-hidden rounded-2xl border border-shop_border bg-white p-3 shadow-xs">
        <p className="px-3 pb-2 pt-1 text-sm font-bold uppercase tracking-wider text-shop_light_green">
          Categories
        </p>
        <div className="flex flex-col gap-1.5">
          {categories?.map((item) => {
            const itemSlug = item?.slug?.current as string;
            const isActive = itemSlug === slug;
            return (
              <button
                type="button"
                onClick={() => handleCategoryChange(itemSlug)}
                key={item?._id}
                className={cn(
                  "flex min-h-11 w-full items-center rounded-xl px-4 py-2 text-left text-base font-semibold capitalize hoverEffect",
                  isActive
                    ? "bg-shop_dark_green text-white shadow-sm"
                    : "text-darkColor hover:bg-shop_mint hover:text-shop_dark_green"
                )}
              >
                {item?.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        {loading ? (
          <div className="flex min-h-80 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-shop_border bg-white py-10 text-center">
            <Loader2 className="h-9 w-9 animate-spin text-shop_dark_green" />
            <span className="text-lg font-semibold text-darkColor">
              Loading products...
            </span>
          </div>
        ) : products?.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {products.map((product: Product) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <NoProductAvailable selectedTab={slug} className="mt-0 w-full" />
        )}
      </div>
    </div>
  );
};

export default CategoryProduct;

"use client";
import { Loader2, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Title } from "./ui/text";
import { Category, Product } from "@/sanity.types";
import React, { useState, useEffect } from "react";
import Container from "./Container";
import CategoryList from "./shop/CategoryList";
import PriceList from "./shop/PriceList";
import NoProductAvailable from "@/components/NoProductAvailable";
import ProductCard from "@/components/ProductCard";
import { useSearchParams } from "next/navigation";

interface Props {
  categories: Category[];
}

const Shop = ({ categories }: Props) => {
  const searchParams = useSearchParams();
  const categoryParam = searchParams?.get("category");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam || null
  );
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        let minPrice = 0;
        let maxPrice: number | null = null;
        if (selectedPrice) {
          if (selectedPrice.endsWith("+")) {
            minPrice = Number(selectedPrice.slice(0, -1));
          } else {
            const [min, max] = selectedPrice.split("-").map(Number);
            minPrice = min;
            maxPrice = max;
          }
        }
        const query = new URLSearchParams({ minPrice: String(minPrice) });
        if (selectedCategory) query.set("category", selectedCategory);
        if (maxPrice !== null) query.set("maxPrice", String(maxPrice));
        const response = await fetch(`/api/products?${query.toString()}`);
        if (!response.ok)
          throw new Error(`Product API returned ${response.status}`);
        const data = (await response.json()) as Product[];
        if (!cancelled) setProducts(data ?? []);
      } catch (error) {
        console.log("Shop Product Fetching Error", error);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void fetchProducts();
    return () => {
      cancelled = true;
    };
  }, [selectedCategory, selectedPrice]);

  const hasFilters = selectedCategory !== null || selectedPrice !== null;

  return (
    <Container className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-shop_border bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
            All Products
          </p>
          <Title>Choose Your Fresh Favorites</Title>
          <p className="text-base text-lightColor">
            {loading
              ? "Loading available items..."
              : `Showing ${products.length} item${products.length === 1 ? "" : "s"}`}
          </p>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(null);
              setSelectedPrice(null);
            }}
            className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-bold text-red-700 hover:bg-red-100 hoverEffect"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
        <aside
          aria-label="Product filters"
          className="space-y-4 lg:sticky lg:top-36"
        >
          <div className="flex items-center gap-2 px-1 text-base font-bold text-shop_dark_green">
            <SlidersHorizontal className="h-5 w-5" />
            <span>Filter Products</span>
          </div>
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
          <PriceList
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
          />
        </aside>

        <div className="min-w-0">
          {loading ? (
            <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-2xl border border-shop_border bg-white p-12">
              <Loader2 className="h-9 w-9 animate-spin text-shop_dark_green" />
              <p className="text-lg font-semibold text-darkColor">
                Loading products...
              </p>
            </div>
          ) : products?.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <NoProductAvailable className="mt-0" />
          )}
        </div>
      </div>
    </Container>
  );
};

export default Shop;

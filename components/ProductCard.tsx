import React from "react";
import { Product } from "@/sanity.types";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import { Flame, StarIcon } from "lucide-react";
import PriceView from "./PriceView";
import AddToCartButton from "./AddToCartButton";
import ProductSideMenu from "./ProductSideMenu";

const ProductCard = ({ product }: { product: Product }) => {
  const isOutOfStock = product?.stock === 0;
  const productHref = `/product/${product?.slug?.current}`;

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-shop_border bg-white shadow-xs hover:border-shop_light_green/60 hover:shadow-md hoverEffect">
      <div className="relative aspect-square overflow-hidden bg-shop_light_bg">
        {product?.images?.[0] && (
          <Link href={productHref} className="block h-full w-full">
            <Image
              src={urlFor(product.images[0]).url()}
              alt={product?.name || "Product image"}
              width={500}
              height={500}
              className={`h-full w-full object-cover object-center transition-transform duration-300 ${
                !isOutOfStock ? "group-hover:scale-105" : "opacity-55 grayscale"
              }`}
            />
          </Link>
        )}

        <ProductSideMenu product={product} />

        {product?.status === "sale" && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-shop_orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
            Sale
          </span>
        )}

        {product?.status === "new" && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-shop_dark_green px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
            New
          </span>
        )}

        {product?.status === "hot" && (
          <Link
            href="/shop"
            aria-label="Hot product"
            className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-shop_orange shadow-sm border border-shop_orange/30"
          >
            <Flame size={14} fill="#c45a10" className="text-shop_orange" />
            <span>Hot</span>
          </Link>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          {product?.category && product.category.length > 0 && (
            <p className="line-clamp-1 text-xs font-bold uppercase tracking-wider text-shop_light_green">
              {product.category.map((cat) => cat).join(", ")}
            </p>
          )}

          <Link href={productHref} className="block">
            <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-bold leading-snug text-darkColor group-hover:text-shop_dark_green hoverEffect">
              {product?.name}
            </h3>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5" aria-label="4 out of 5 stars">
              {[...Array(5)].map((_, index) => (
                <StarIcon
                  size={15}
                  key={index}
                  className={
                    index < 4 ? "text-amber-500" : "text-gray-300"
                  }
                  fill={index < 4 ? "#f59e0b" : "#e5e7eb"}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-shop_light_text">
              (120)
            </span>
          </div>

          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
              isOutOfStock
                ? "bg-red-50 text-red-700 border border-red-200"
                : "bg-shop_mint text-shop_dark_green"
            }`}
          >
            {isOutOfStock
              ? "Out of Stock"
              : `${product?.stock} in stock`}
          </span>
        </div>

        <div className="mt-auto space-y-3 pt-1">
          <PriceView
            price={product?.price}
            discount={product?.discount}
            className="text-xl"
          />

          <AddToCartButton product={product} className="w-full" />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;

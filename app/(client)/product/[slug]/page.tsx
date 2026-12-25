import React from "react";
import { getProductBySlug } from "@/sanity/queries";
import Container from "@/components/Container";
import ImageView from "@/components/ImageView";
import {
  ArrowLeft,
  CheckCircle2,
  CornerDownLeft,
  StarIcon,
  Truck,
  XCircle,
} from "lucide-react";
import PriceView from "@/components/PriceView";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCharacteristics from "@/components/ProductCharacteristics";
import ProductInfoTabs from "@/components/ProductInfoTabs";
import ProductSideMenu from "@/components/ProductSideMenu";
import { notFound } from "next/navigation";
import Link from "next/link";

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return notFound();
  }

  const inStock = (product?.stock as number) > 0;

  return (
    <Container className="space-y-8 py-6 md:py-10">
      <Link
        href="/shop"
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-white px-4 text-base font-semibold text-shop_dark_green hover:border-shop_light_green hover:bg-shop_mint hoverEffect"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back to Shop</span>
      </Link>

      <div className="flex flex-col gap-8 rounded-3xl border border-shop_border bg-white p-5 shadow-xs sm:p-8 md:flex-row lg:gap-12">
        {product?.images && (
          <ImageView images={product.images} isStock={product.stock} />
        )}

        <div className="flex w-full flex-col gap-6 md:w-1/2">
          <div className="space-y-3">
            {product?.variant && (
              <span className="inline-flex rounded-full bg-shop_mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-shop_dark_green">
                {product.variant}
              </span>
            )}

            <h1 className="text-3xl font-extrabold leading-tight text-darkColor sm:text-4xl">
              {product?.name}
            </h1>

            <p className="text-base leading-relaxed text-lightColor">
              {product?.description}
            </p>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <StarIcon
                    key={index}
                    size={18}
                    className="text-amber-500"
                    fill="#f59e0b"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-shop_light_text">
                Rated 5.0 (120 Reviews)
              </span>
            </div>
          </div>

          <div className="space-y-3 border-y border-shop_border py-5">
            <PriceView
              price={product?.price}
              discount={product?.discount}
              className="text-3xl font-extrabold"
            />

            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${
                inStock
                  ? "bg-shop_mint text-shop_dark_green"
                  : "border border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {inStock ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>In Stock ({product?.stock} available)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  <span>Out of Stock</span>
                </>
              )}
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="flex-1">
              <AddToCartButton product={product} />
            </div>
            <ProductSideMenu product={product} inline />
          </div>

          <ProductCharacteristics product={product} />

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-shop_border bg-shop_cream p-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-shop_orange shadow-xs">
                <Truck className="h-6 w-6" />
              </span>
              <div>
                <p className="text-base font-bold text-darkColor">
                  Free Delivery
                </p>
                <p className="text-sm text-lightColor">
                  On orders over Rp 121.000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-shop_border bg-shop_cream p-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-shop_orange shadow-xs">
                <CornerDownLeft className="h-6 w-6" />
              </span>
              <div>
                <p className="text-base font-bold text-darkColor">
                  Quality Guarantee
                </p>
                <p className="text-sm text-lightColor">
                  Freshly checked before delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full rounded-3xl border border-shop_border bg-white p-5 shadow-xs sm:p-8">
        {product && (
          <ProductInfoTabs
            product={product}
            slug={slug}
            reviews={
              (
                product as typeof product & {
                  reviews?: Array<{
                    _id: string;
                    authorName?: string;
                    rating?: number;
                    comment?: string;
                    _createdAt?: string;
                  }>;
                }
              ).reviews ?? []
            }
          />
        )}
      </div>
    </Container>
  );
};

export default SingleProductPage;

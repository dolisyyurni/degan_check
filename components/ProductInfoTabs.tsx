"use client";

import { useState } from "react";
import { useActionState } from "react";
import { SignInButton, Show } from "@clerk/nextjs";
import type { Product } from "@/sanity.types";
import { submitProductReview, type ReviewActionState } from "@/app/(client)/product/[slug]/actions";

type ProductInfoTabsProps = {
  product: Product;
  slug: string;
  reviews?: ProductReview[];
};

type ProductReview = {
  _id: string;
  authorName?: string;
  rating?: number;
  comment?: string;
  _createdAt?: string;
};

const tabs = ["Description", "Additional Information", "Reviews"] as const;
type Tab = (typeof tabs)[number];

const initialReviewState: ReviewActionState = { status: "idle", message: "" };

export default function ProductInfoTabs({ product, slug, reviews = [] }: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("Description");
  const [reviewState, reviewAction, isPending] = useActionState(submitProductReview, initialReviewState);

  return (
    <section className="w-full" aria-label="Product information">
      <div
        className="flex w-full flex-col gap-2 rounded-2xl border border-shop_border bg-shop_cream p-1.5 sm:flex-row"
        role="tablist"
        aria-label="Product details"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            id={`product-tab-${tab.replaceAll(" ", "-").toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            aria-controls="product-tab-panel"
            onClick={() => setActiveTab(tab)}
            className={`min-h-12 flex-1 rounded-xl px-4 py-2.5 text-base font-bold transition-colors ${
              activeTab === tab
                ? "bg-shop_dark_green text-white shadow-sm"
                : "text-darkColor hover:bg-shop_mint hover:text-shop_dark_green"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        id="product-tab-panel"
        role="tabpanel"
        aria-labelledby={`product-tab-${activeTab.replaceAll(" ", "-").toLowerCase()}`}
        className="min-h-40 pt-6 text-base leading-relaxed text-lightColor"
      >
        {activeTab === "Description" && (
          <p className="whitespace-pre-line text-base leading-relaxed text-lightColor">
            {product.description || "Product description is not yet available."}
          </p>
        )}

        {activeTab === "Additional Information" && (
          <dl className="divide-y divide-shop_border rounded-2xl border border-shop_border bg-shop_cream px-5">
            <div className="flex justify-between gap-6 py-4">
              <dt className="font-bold text-darkColor">Type</dt>
              <dd className="capitalize">{product.variant || "—"}</dd>
            </div>
            <div className="flex justify-between gap-6 py-4">
              <dt className="font-bold text-darkColor">Category</dt>
              <dd>
                {product.category?.length
                  ? `${product.category.length} categories`
                  : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-6 py-4">
              <dt className="font-bold text-darkColor">Availability</dt>
              <dd className="font-semibold text-shop_dark_green">
                {(product.stock ?? 0) > 0 ? "In stock" : "Out of stock"}
              </dd>
            </div>
          </dl>
        )}

        {activeTab === "Reviews" && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-darkColor">
                Customer Reviews ({reviews.length})
              </h3>
              {reviews.length === 0 ? (
                <p className="mt-2 text-base text-lightColor">
                  There are no reviews for this product yet. Be the first to share your experience.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {reviews.map((review) => (
                    <li
                      key={review._id}
                      className="rounded-2xl border border-shop_border bg-shop_cream p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-base font-bold text-darkColor">
                          {review.authorName || "Customer"}
                        </p>
                        <p
                          className="text-lg text-amber-500"
                          aria-label={`${review.rating ?? 0} out of 5 stars`}
                        >
                          {"★".repeat(
                            Math.min(5, Math.max(0, review.rating ?? 0))
                          )}
                          {"☆".repeat(
                            5 - Math.min(5, Math.max(0, review.rating ?? 0))
                          )}
                        </p>
                      </div>
                      {review._createdAt && (
                        <time
                          className="text-sm text-shop_light_text"
                          dateTime={review._createdAt}
                        >
                          {new Intl.DateTimeFormat("id-ID", {
                            dateStyle: "medium",
                          }).format(new Date(review._createdAt))}
                        </time>
                      )}
                      <p className="mt-2.5 whitespace-pre-line text-base text-darkColor">
                        {review.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-shop_border bg-shop_cream p-6">
              <h3 className="text-lg font-bold text-darkColor">
                Write a review
              </h3>
              <Show when="signed-in">
                <form action={reviewAction} className="mt-4 space-y-4">
                  <input type="hidden" name="productId" value={product._id} />
                  <input type="hidden" name="slug" value={slug} />
                  <label
                    className="block text-base font-semibold text-darkColor"
                    htmlFor="review-rating"
                  >
                    Rating
                    <select
                      id="review-rating"
                      name="rating"
                      required
                      defaultValue="5"
                      className="mt-2 block h-12 w-full rounded-xl border border-input bg-white px-4 text-base text-darkColor"
                    >
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Good</option>
                      <option value="3">3 - Fair</option>
                      <option value="2">2 - Poor</option>
                      <option value="1">1 - Very Poor</option>
                    </select>
                  </label>
                  <label
                    className="block text-base font-semibold text-darkColor"
                    htmlFor="review-comment"
                  >
                    Your review
                    <textarea
                      id="review-comment"
                      name="comment"
                      required
                      minLength={10}
                      maxLength={1000}
                      rows={4}
                      placeholder="Tell us about your experience with this product (10–1000 characters)."
                      className="mt-2 block w-full rounded-xl border border-input bg-white px-4 py-3 text-base text-darkColor placeholder:text-shop_lighter_text"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex h-12 items-center justify-center rounded-xl bg-shop_dark_green px-6 text-base font-bold text-white shadow-sm hover:bg-shop_light_green disabled:opacity-60 hoverEffect"
                  >
                    {isPending ? "Sending..." : "Submit Review"}
                  </button>
                  {reviewState.message && (
                    <p
                      role="status"
                      className={`text-base font-semibold ${
                        reviewState.status === "error"
                          ? "text-red-700"
                          : "text-shop_dark_green"
                      }`}
                    >
                      {reviewState.message}
                    </p>
                  )}
                </form>
              </Show>
              <Show when="signed-out">
                <p className="mt-3 text-base text-lightColor">
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="font-bold text-shop_dark_green underline underline-offset-4 hover:text-shop_light_green"
                    >
                      Log in to write a review
                    </button>
                  </SignInButton>
                </p>
              </Show>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

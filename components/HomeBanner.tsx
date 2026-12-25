import React from "react";
import Link from "next/link";
import Image from "next/image";
import { banner } from "@/assets";
import { ArrowRight, CheckCircle2, Droplets, Sparkles } from "lucide-react";

const highlights = [
  "100% Fresh Natural Coconut",
  "Easy QRIS Payment",
  "Friendly Lampung Delivery",
];

const HomeBanner = () => {
  return (
    <section className="hero-surface relative overflow-hidden rounded-3xl border border-shop_border px-6 py-10 shadow-sm sm:px-10 md:py-12 lg:px-16 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border-2 border-shop_light_green/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-shop_sand/50"
      />

      <div className="relative z-10 grid items-center gap-10 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-shop_light_green/25 bg-white/90 px-4 py-1.5 text-sm font-bold text-shop_dark_green shadow-xs">
            <Sparkles className="h-4 w-4 text-shop_orange" />
            <span>Fresh from Lampung • Picked Daily</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-shop_dark_green sm:text-4xl lg:text-5xl">
            Savor the pure goodness of{" "}
            <span className="text-shop_light_green">fresh young coconut</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-lightColor sm:text-lg">
            Refreshing coconut water, delicious drinks, and comforting snacks
            delivered cleanly to your door — simple to choose, easy to order.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/shop"
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-shop_dark_green px-7 text-base font-bold text-white shadow-md hover:bg-shop_light_green hoverEffect"
            >
              <span>Shop Fresh Products</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <a
              href="#categories"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border-2 border-shop_dark_green/25 bg-white px-6 text-base font-bold text-shop_dark_green hover:border-shop_dark_green hover:bg-shop_mint hoverEffect"
            >
              <span>Browse Categories</span>
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-darkColor"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-shop_light_green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center justify-center md:col-span-5">
          <div
            aria-hidden="true"
            className="coconut-glow absolute inset-0 rounded-full"
          />
          <div className="relative w-full max-w-sm md:max-w-md">
            <Image
              src={banner}
              alt="Fresh young green coconuts splashing clear coconut water"
              priority
              className="relative z-10 mx-auto h-auto w-full object-contain drop-shadow-2xl"
            />
            <div className="relative z-20 mx-auto mt-3 flex w-fit items-center gap-2.5 rounded-2xl border border-shop_border bg-white/95 px-4 py-2.5 shadow-md md:absolute md:-bottom-3 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:whitespace-nowrap">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
                <Droplets className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-darkColor">
                  Chilled & Hygienic
                </p>
                <p className="text-xs font-medium text-shop_light_text">
                  Ready to enjoy every day
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
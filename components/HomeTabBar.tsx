import React from "react";
import { productType } from "@/constants/data";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, CupSoda, UtensilsCrossed } from "lucide-react";
import { Title } from "./ui/text";

interface Props {
  selectedTab: string;
  onTabSelect: (tab: string) => void;
}

const getTabIcon = (title: string) => {
  const lower = title.toLowerCase();
  if (lower.includes("drink")) return <CupSoda className="h-5 w-5" />;
  return <UtensilsCrossed className="h-5 w-5" />;
};

const HomeTabBar = ({ selectedTab, onTabSelect }: Props) => {
  return (
    <div className="flex flex-col gap-5 border-b border-shop_border pb-5 md:flex-row md:items-end md:justify-between">
      <div className="space-y-1.5">
        <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
          Our Menu
        </p>
        <Title>
          <span id="featured-menu-heading">Popular Foods & Drinks</span>
        </Title>
        <p className="text-base text-lightColor">
          Tap a category below to browse fresh items ready to order.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center gap-2 rounded-2xl border border-shop_border bg-white p-1.5 shadow-xs"
          role="tablist"
          aria-label="Product type filter"
        >
          {productType?.map((item) => {
            const isSelected = selectedTab === item?.title;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onTabSelect(item?.title)}
                key={item?.title}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-base font-bold hoverEffect",
                  isSelected
                    ? "bg-shop_dark_green text-white shadow-sm"
                    : "text-darkColor hover:bg-shop_mint hover:text-shop_dark_green"
                )}
              >
                {getTabIcon(item.title)}
                <span>{item?.title}</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/shop"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-shop_dark_green/25 bg-white px-5 text-base font-bold text-shop_dark_green hover:border-shop_dark_green hover:bg-shop_dark_green hover:text-white hoverEffect"
        >
          <span>See All</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default HomeTabBar;

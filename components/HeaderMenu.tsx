"use client";
import { HeaderData } from "@/constants/data";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import React from "react";

const HeaderMenu = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden md:inline-flex items-center gap-2 rounded-2xl border border-shop_border/70 bg-shop_cream p-1.5"
    >
      {HeaderData?.map((item) => {
        const isActive =
          item.link === "/"
            ? pathname === "/"
            : pathname.startsWith(item.link);
        return (
          <Link
            key={item.title}
            href={item.link}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex h-10 items-center rounded-xl px-5 text-base font-semibold hoverEffect",
              isActive
                ? "bg-shop_dark_green text-white shadow-sm"
                : "text-darkColor hover:bg-shop_mint hover:text-shop_dark_green"
            )}
          >
            {item?.title}
          </Link>
        );
      })}
    </nav>
  );
};

export default HeaderMenu;
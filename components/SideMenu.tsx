"use client";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categoriesData, HeaderData } from "@/constants/data";
import React, { FC, useEffect } from "react";
import SocialMedia from "./SocialMedia";
import { useOutsideClick } from "@/hooks";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 h-screen w-full bg-darkColor/60 backdrop-blur-xs hoverEffect",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <div
        ref={sidebarRef}
        className="flex h-screen w-[85%] max-w-sm flex-col justify-between overflow-y-auto bg-shop_dark_green p-6 text-white shadow-2xl"
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
            <Logo
              className="text-white group-hover:text-emerald-200"
              spanDesign="text-emerald-300 group-hover:text-white"
              hideIcon
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 text-white hover:bg-white/15 hoverEffect"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-2">
            <p className="px-2 text-xs font-bold uppercase tracking-widest text-emerald-200">
              Menu
            </p>
            {HeaderData?.map((item) => {
              const isActive =
                item.link === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.link);
              return (
                <Link
                  href={item.link}
                  key={item.title}
                  onClick={onClose}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-lg font-semibold hoverEffect",
                    isActive
                      ? "bg-white text-shop_dark_green"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  <span>{item.title}</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              );
            })}
          </div>

          <div className="space-y-2">
            <p className="px-2 text-xs font-bold uppercase tracking-widest text-emerald-200">
              Categories
            </p>
            <div className="space-y-1.5">
              {categoriesData.map((cat) => (
                <Link
                  key={cat.link}
                  href={`/category/${cat.link}`}
                  onClick={onClose}
                  className="flex min-h-11 items-center rounded-xl px-4 py-2 text-base font-medium text-emerald-50 hover:bg-white/10 hoverEffect"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 pt-5">
          <p className="mb-3 text-sm font-medium text-emerald-100">
            Follow & visit us
          </p>
          <SocialMedia
            iconClassName="border-white/30 text-white hover:bg-white hover:text-shop_dark_green hover:border-white"
            tooltipClassName="bg-white text-darkColor"
          />
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
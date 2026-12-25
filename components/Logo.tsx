import { cn } from "@/lib/utils";
import { Leaf } from "lucide-react";
import Link from "next/link";
import React from "react";

const Logo = ({
  className,
  spanDesign,
  hideIcon = false,
}: {
  className?: string;
  spanDesign?: string;
  hideIcon?: boolean;
}) => {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group shrink-0"
      aria-label="Degan Check home"
    >
      {!hideIcon && (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-shop_dark_green text-white shadow-sm group-hover:bg-shop_light_green hoverEffect">
          <Leaf className="h-5 w-5" strokeWidth={2.4} />
        </span>
      )}
      <span
        className={cn(
          "text-xl sm:text-2xl font-extrabold tracking-tight text-shop_dark_green group-hover:text-shop_light_green hoverEffect font-sans",
          className
        )}
      >
        Degan{" "}
        <span
          className={cn(
            "text-shop_light_green group-hover:text-shop_dark_green",
            spanDesign
          )}
        >
          Check
        </span>
      </span>
    </Link>
  );
};

export default Logo;
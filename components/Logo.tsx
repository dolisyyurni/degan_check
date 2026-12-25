import { cn } from "@/lib/utils";
import Image from "next/image";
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
        <Image
          src="/favicon.ico"
          alt=""
          width={40}
          height={40}
          unoptimized
          className="h-10 w-10 shrink-0 object-contain"
        />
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

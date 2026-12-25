import Logo from "@/components/Logo";
import Link from "next/link";
import React from "react";
import "./globals.css";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-shop_cream px-4 py-16">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-shop_border bg-white p-8 text-center shadow-sm">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-wider text-shop_orange">
            Page Not Found
          </p>
          <h2 className="text-3xl font-extrabold text-darkColor">
            Looking for something?
          </h2>
          <p className="text-base leading-relaxed text-lightColor">
            We&apos;re sorry. The web address you entered could not be found on
            our site.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <Link
            href="/"
            className="flex h-12 w-full items-center justify-center rounded-xl bg-shop_dark_green px-4 text-base font-bold text-white shadow-sm hover:bg-shop_light_green hoverEffect"
          >
            Go to Home Page
          </Link>
          <Link
            href="/shop"
            className="flex h-12 w-full items-center justify-center rounded-xl border border-shop_border bg-shop_cream px-4 text-base font-bold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hoverEffect"
          >
            Browse All Products
          </Link>
        </div>

        <p className="text-sm text-lightColor">
          Need help? Visit{" "}
          <Link
            href="/help"
            className="font-bold text-shop_dark_green underline underline-offset-4"
          >
            Help
          </Link>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-bold text-shop_dark_green underline underline-offset-4"
          >
            Contact Us
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default NotFoundPage;
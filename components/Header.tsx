import React from "react";
import Container from "./Container";
import SearchBar from "./SearchBar";
import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import SignIn from "./Signin";
import MobileMenu from "./MobileMenu";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, UserButton, Show } from "@clerk/nextjs";
import Link from "next/link";
import { ClipboardList, Clock, Truck } from "lucide-react";
import { getMyOrders } from "@/sanity/queries";

const Header = async () => {
  const user = await currentUser();
  const { userId } = await auth();
  let orders = null;
  if (userId) {
    orders = await getMyOrders(userId);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-shop_border bg-white/95 shadow-xs backdrop-blur-md">
      <div className="bg-shop_dark_green text-white">
        <Container className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 text-xs sm:text-sm font-medium sm:justify-between">
          <p className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>Free delivery on orders over Rp 121.000</span>
          </p>
          <p className="hidden items-center gap-2 sm:inline-flex text-emerald-100">
            <Clock className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>Open Mon, Wed–Sun: 08:00–18:00 • Lampung</span>
          </p>
        </Container>
      </div>

      <Container className="flex items-center justify-between gap-3 py-3.5 text-darkColor">
        <div className="flex items-center gap-2.5">
          <MobileMenu />
          <Logo />
        </div>

        <HeaderMenu />

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <SearchBar />
          <FavoriteButton />
          <CartIcon />

          <ClerkLoaded>
            <Show when="signed-in">
              <Link
                href="/orders"
                className="group relative inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-shop_cream px-2.5 sm:px-3 text-sm font-semibold text-darkColor hover:border-shop_light_green hover:bg-shop_mint hover:text-shop_dark_green hoverEffect"
                aria-label={`Orders, ${orders?.length ?? 0}`}
              >
                <ClipboardList className="h-5 w-5 shrink-0" />
                <span className="hidden xl:inline">Orders</span>
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-shop_dark_green px-1 text-[11px] font-bold text-white shadow-sm">
                  {orders?.length ? orders.length : 0}
                </span>
              </Link>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-shop_border bg-white">
                <UserButton />
              </div>
            </Show>
            {!user && <SignIn />}
          </ClerkLoaded>
        </div>
      </Container>
    </header>
  );
};

export default Header;

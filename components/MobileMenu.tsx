"use client";
import { Menu } from "lucide-react";
import React, { useState } from "react";
import SideMenu from "./SideMenu";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Open menu"
        aria-expanded={isSidebarOpen}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-shop_border bg-shop_cream text-shop_dark_green hover:border-shop_light_green hover:bg-shop_mint hoverEffect md:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>
      <div className="md:hidden">
        {isSidebarOpen && (
          <SideMenu
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default MobileMenu;
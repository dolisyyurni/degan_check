import type { Metadata } from "next";
import "../globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: {
    template: "%s - Degan Check",
    default: "Degan Check — Fresh Tropical Coconut",
  },
  description:
    "Degan Check online shop, your one-stop shop for exotic fresh young coconut drinks and snacks from Lampung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <div className="flex min-h-screen flex-col bg-shop_cream text-darkColor">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ClerkProvider>
  );
}

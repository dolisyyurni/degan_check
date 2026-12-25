import { Toaster } from "react-hot-toast";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-shop_cream text-darkColor">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 3200,
            style: {
              background: "#0b422e",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: 600,
              borderRadius: "12px",
              padding: "12px 18px",
            },
          }}
        />
      </body>
    </html>
  );
};

export default RootLayout;

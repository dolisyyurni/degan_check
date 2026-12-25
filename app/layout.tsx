import { Toaster } from "react-hot-toast";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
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

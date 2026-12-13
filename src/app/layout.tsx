import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchDrawer } from "@/components/SearchDrawer";
import { AccountModal } from "@/components/AccountModal";
import { ToastBanner } from "@/components/ToastBanner";

export const metadata: Metadata = {
  title: "IZEL — Contemporary Luxury Women & Kids Fashion",
  description:
    "Discover IZEL. Minimalist architectural silhouettes, breathable natural fabrics, and refined everyday luxury for Women and Kids.",
  icons: {
    icon: "/images/izel-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-offwhite text-obsidian font-sans antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchDrawer />
          <AccountModal />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "Smergen.com",
  description: "Манга орчуулгын сайт",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-black text-white antialiased">
  <SessionProvider>
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  </SessionProvider>
</body>
    </html>
  );
}
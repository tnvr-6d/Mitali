import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Baloo_Da_2 } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/i18n";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const baloo = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "মিতালি — মাছ চাষির AI বন্ধু",
  description: "কম খাবারে বেশি মাছ, রাতে মাছ মরা বন্ধ। বাংলায় পুকুর ব্যবস্থাপনা সহায়ক।",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "মিতালি",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D3C52",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${baloo.variable}`}>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

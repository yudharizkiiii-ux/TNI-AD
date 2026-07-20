import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ArmyHub – Portal Digital Prajurit",
  description: "Portal digital terpadu prajurit TNI untuk manajemen administrasi, pusat pembelajaran mandiri, pelacakan kebugaran jasmani, kesehatan, dan pengembangan karier.",
  keywords: ["TNI", "ArmyHub", "Portal Prajurit", "Kebugaran Militer", "Pembelajaran Militer", "SOP Militer"],
  authors: [{ name: "ArmyHub Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}

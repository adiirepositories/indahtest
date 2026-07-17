import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/layout/footer/footer";
import CategoryFooter from "./components/layout/footer/categoryFooter";
import PaymentShippingSection from "./components/layout/footer/PaymentShippingSection";
import TopNavBar from "./components/layout/header/TopNavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indah Mall",
  description: "Indah Mall - Your One-Stop Online Shopping Destination",
  //   icons: {
  //   icon: '/favicon.svg', // Points to public/custom-icon.png
  //   shortcut: '/favicon.svg',
  //   apple: '/favicon.svg'
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TopNavBar />
        {children}
        <CategoryFooter />
        <PaymentShippingSection />
        <Footer />
      </body>
    </html>
  );
}

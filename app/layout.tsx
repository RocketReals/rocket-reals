import type { Metadata } from "next";
import { Baloo_2, Geist, Geist_Mono } from "next/font/google";
import { brand } from "@/lib/brand";
import HubSpotScript from "@/components/custom/forms/HubSpotScript";
import { LeadFormProvider } from "@/components/custom/forms/LeadFormModal";
import { ToastProvider } from "@/components/custom/Toast";
import "./globals.css";
import Header from "@/components/custom/Header";
import Footer from "@/components/custom/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const ballo2 = Baloo_2({
  variable: "--font-ballo2",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: brand.name,
  description: brand.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ballo2.variable} h-full antialiased`}
    >
      <head>
        <HubSpotScript />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ToastProvider>
          <LeadFormProvider>
            <Header/>
            {children}
            <Footer />
          </LeadFormProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

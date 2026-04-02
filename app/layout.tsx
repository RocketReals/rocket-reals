import type { Metadata } from "next";
import { brand } from "@/lib/brand";
import HubSpotScript from "@/components/custom/forms/HubSpotScript";
import { LeadFormProvider } from "@/components/custom/forms/LeadFormModal";
import { ToastProvider } from "@/components/custom/Toast";
import "./globals.css";
import Header from "@/components/custom/Header";
import Footer from "@/components/custom/Footer";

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
      className="h-full antialiased"
      style={{ fontFamily: '"univers-next-pro", sans-serif' }}
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Adobe Fonts — univers-next-pro */}
        <link rel="stylesheet" href="https://use.typekit.net/lhc4sws.css" />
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

import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import FooterShell from "@/components/FooterShell";
import PageBreadcrumbBar from "@/components/PageBreadcrumbBar";
import Providers from "@/components/Providers";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={cn("h-full", "antialiased", inter.variable, "font-sans", geist.variable)}>
        <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        <Providers>
        <Header />
        <PageBreadcrumbBar />
        <main className="flex-1 pt-0">{children}</main>
        <FooterShell />
        </Providers>
      </body>
    </html>
  );
}

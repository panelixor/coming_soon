import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getSiteConfig } from "@/lib/sites";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const getSite = await getSiteConfig();

  return {
    title: getSite?.name ? `${getSite.name} | Coming Soon` : "Coming Soon",
    description: "We're working hard to bring you something amazing. Stay tuned for updates!",
    ...(getSite?.faviconUrl && {
      icons: {
        icon: getSite.faviconUrl,
        apple: getSite.faviconUrl,
      }
    })
  }
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div className="min-h-full flex-1" />}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}

async function SiteShell({ children }: { children: React.ReactNode }) {
  const getSite = await getSiteConfig();
  return (
    <div
      className="flex min-h-full flex-1 flex-col"
      style={
        getSite ? 
          {
            backgroundColor: getSite.bgColor
          } :
          undefined
      }
    >
      {children}
    </div>
  );
}
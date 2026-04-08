import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Desert Oasis Plumbing LLC — Water You Can Trust',
  description: 'Professional 24/7 emergency plumbing services in Phoenix, AZ. Family-owned, licensed, insured, and serving the Valley since 2008.',
  keywords: ["plumber phoenix, emergency plumbing, water heater repair, bathroom remodeling, licensed plumber az"],
  openGraph: {
    "title": "Desert Oasis Plumbing LLC — Water You Can Trust",
    "description": "Professional 24/7 emergency plumbing services in Phoenix, AZ.",
    "siteName": "Desert Oasis Plumbing"
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} ${inter.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

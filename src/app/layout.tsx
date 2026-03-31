import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Malta Café – Петрич | Кафе и Лаундж',
  description: 'Malta Café е вашето любимо място в сърцето на Петрич. Отворени всеки ден от 08:00 до 00:00 за качествено кафе, коктейли, наргиле и пресни пици.',
  keywords: ["Malta Cafe Petrich, Петрич кафе, наргиле Петрич, кафе и коктейли Петрич"],
  openGraph: {
    "title": "Malta Café – Петрич",
    "description": "Изтънченост и уют в центъра на Петрич.",
    "siteName": "Malta Café"
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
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
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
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

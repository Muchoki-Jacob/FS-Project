// Root layout: global styles and page metadata. The two brand fonts are the site's own files; tokens.css names them.
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { copy } from "@/content/copy";
import "@/styles/globals.css";

const titleFont = localFont({ src: "../../public/fonts/bebas-neue.woff2", weight: "400", variable: "--font-bebas-neue" });
const readingFont = localFont({ src: "../../public/fonts/dm-sans.woff2", weight: "400 700", variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

// The scene runs under a phone's notch and home bar; the header keeps clear of them with safe-area padding.
// Zoom stays enabled.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${titleFont.variable} ${readingFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

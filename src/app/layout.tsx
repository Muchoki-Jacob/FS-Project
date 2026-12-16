// Root layout: global styles and page metadata. Fonts come from tokens.css until brand fonts are chosen.
import type { Metadata, Viewport } from "next";
import { copy } from "@/content/copy";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

// The scene runs under a phone's notch and home bar; the header and Skip keep clear of them with safe-area padding.
// Zoom stays enabled.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

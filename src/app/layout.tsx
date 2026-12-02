// Root layout: global styles and page metadata. Fonts come from tokens.css until brand fonts are chosen.
import type { Metadata } from "next";
import { copy } from "@/content/copy";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMA — A product, presented differently.",
  description: "A premium, scroll-driven product experience for independent brands and thoughtful products.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "FORMA — A product, presented differently.",
    description: "A product story told through movement, material and detail.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

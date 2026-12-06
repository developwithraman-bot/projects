import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "dear you ♡ — a little corner of love",
  description: "A tiny pink corner of the internet, made with love, teddy bears and little surprises.",
  openGraph: {
    title: "dear you ♡ — a little corner of love",
    description: "A little website to remind you how very loved you are.",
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

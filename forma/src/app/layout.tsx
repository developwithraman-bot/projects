import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "miles apart, close at heart ♡",
  description: "A little sunshine-filled storybook, with hugs and love sent across the miles.",
  openGraph: {
    title: "miles apart, close at heart ♡",
    description: "A little storybook for someone very loved.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

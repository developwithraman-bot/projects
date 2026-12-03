import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "./components/store-provider";
import MotionSystem from "./components/motion-system";
import { CatalogProvider } from "./lib/use-catalog";
import RouteTransition from "./components/route-transition";

export const metadata: Metadata = {
  title: { default: "AURELLE — The Art of Becoming", template: "%s | AURELLE" },
  description: "A considered wardrobe for the modern muse. Discover timeless silhouettes, tactile textures, and quietly distinctive pieces by AURELLE.",
  applicationName: "AURELLE",
  metadataBase: new URL("https://projects.aurelle.workers.dev"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "AURELLE — The Art of Becoming",
    description: "A considered wardrobe for the modern muse.",
    type: "website",
    url: "https://projects.aurelle.workers.dev/",
    siteName: "AURELLE",
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELLE — The Art of Becoming",
    description: "A considered wardrobe for the modern muse."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CatalogProvider><StoreProvider><RouteTransition>{children}</RouteTransition><MotionSystem/></StoreProvider></CatalogProvider></body></html>;
}

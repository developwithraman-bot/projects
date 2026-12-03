import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "./components/store-provider";
import MotionSystem from "./components/motion-system";

export const metadata: Metadata = {
  title: { default: "AURELLE — The Art of Becoming", template: "%s | AURELLE" },
  description: "A considered wardrobe for the modern muse. Discover timeless silhouettes, tactile textures, and quietly distinctive pieces by AURELLE.",
  applicationName: "AURELLE",
  metadataBase: new URL("https://aurelle.example"),
  openGraph: { title: "AURELLE — The Art of Becoming", description: "A considered wardrobe for the modern muse.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider>{children}<MotionSystem/></StoreProvider></body></html>;
}
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "./components/site-header";

export default function NotFound() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="empty-state">
        <span className="kicker">AURELLE · 404</span>
        <h1>This page has wandered.</h1>
        <p>The page you are looking for is no longer here.</p>
        <Link className="button-dark" href="/shop"><ArrowLeft size={14}/> Return to the collection</Link>
      </section>
    </main>
  );
}

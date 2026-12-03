"use client";
import { useEffect, useState } from "react";
import { products as fallbackProducts, type Product } from "./catalog";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/products?select=slug,name,category,price,color,description,details,image,tag&active=eq.true&order=featured.desc,created_at.desc`,
          { headers: { apikey: SUPABASE_KEY!, Authorization: `Bearer ${SUPABASE_KEY}` }, signal: controller.signal, cache: "no-store" }
        );
        if (!response.ok) throw new Error(`Supabase catalog request failed: ${response.status}`);
        const rows = await response.json() as Array<{
          slug: string; name: string; category: string; price: number; color: string;
          description: string | null; details: string[] | null; image: string | null; tag: string | null;
        }>;
        if (rows.length) {
          setProducts(rows.map(row => {
            const fallback = fallbackProducts.find(item => item.slug === row.slug) ?? fallbackProducts[0];
            return {
              slug: row.slug, name: row.name, category: row.category, price: Number(row.price),
              color: row.color, description: row.description ?? "", details: row.details ?? [],
              image: row.slug === "column-trouser" ? fallback.image : (row.image?.trim() || fallback.image),
              ...(row.tag ? { tag: row.tag } : {})
            };
          }));
          setIsLive(true);
        }
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") console.error(error);
      }
    }
    void load();
    return () => controller.abort();
  }, []);
  return { products, isLive };
}

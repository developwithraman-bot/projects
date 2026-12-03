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
          const localBySlug = new Map<string, Product>(fallbackProducts.map(item => [item.slug, item] as const));
          const remoteBySlug = new Map<string, (typeof rows)[number]>(rows.map(row => [row.slug, row] as const));
          const merged: Product[] = fallbackProducts.map(local => {
            const row = remoteBySlug.get(local.slug);
            if (!row) return local;
            return {
              ...local,
              name: row.name || local.name,
              category: row.category || local.category,
              price: Number.isFinite(Number(row.price)) ? Number(row.price) : local.price,
              color: row.color || local.color,
              description: row.description ?? local.description,
              details: row.details?.length ? row.details : local.details,
              // Keep the curated editorial images for the trending assortment.
              image: local.trending ? local.image : (row.image?.trim() || local.image),
              tag: local.tag || row.tag || undefined
            };
          });

          rows.forEach(row => {
            if (localBySlug.has(row.slug)) return;
            merged.push({
              slug: row.slug,
              name: row.name,
              category: row.category,
              price: Number(row.price),
              color: row.color,
              description: row.description ?? "",
              details: row.details ?? [],
              image: row.image?.trim() || fallbackProducts[0].image,
              ...(row.tag ? { tag: row.tag } : {})
            });
          });

          merged.sort((a, b) => {
            const rankA = a.trending ? (a.trendRank ?? 999) : 1000;
            const rankB = b.trending ? (b.trendRank ?? 999) : 1000;
            return rankA - rankB;
          });
          setProducts(merged);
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

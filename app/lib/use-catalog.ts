"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products as fallbackProducts, type Product } from "./catalog";

type CatalogContextValue = { products: Product[]; isLive: boolean };
const CatalogContext = createContext<CatalogContextValue | null>(null);

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

type CatalogRow = {
  slug: string;
  name: string;
  category: string;
  price: number;
  color: string;
  description: string | null;
  details: string[] | null;
  image: string | null;
  tag: string | null;
};

function validRemoteProduct(row: CatalogRow) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug)
    && Boolean(row.name?.trim())
    && Boolean(row.category?.trim())
    && Number.isFinite(Number(row.price))
    && Number(row.price) >= 0;
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/products?select=slug,name,category,price,color,description,details,image,tag&active=eq.true&order=featured.desc,created_at.desc`,
          {
            headers: { apikey: SUPABASE_KEY!, Authorization: `Bearer ${SUPABASE_KEY}` },
            signal: controller.signal,
            cache: "no-store"
          }
        );

        if (!response.ok) throw new Error(`Supabase catalogue request failed: ${response.status}`);
        const rows = await response.json() as CatalogRow[];
        const validRows = rows.filter(validRemoteProduct);
        if (!validRows.length) return;

        const localBySlug = new Map(fallbackProducts.map(item => [item.slug, item] as const));
        const remoteBySlug = new Map(validRows.map(row => [row.slug, row] as const));

        const merged: Product[] = fallbackProducts.map(local => {
          const row = remoteBySlug.get(local.slug);
          if (!row) return local;
          return {
            ...local,
            name: row.name.trim() || local.name,
            category: row.category.trim() || local.category,
            price: Number(row.price),
            color: row.color?.trim() || local.color,
            description: row.description ?? local.description,
            details: row.details?.length ? row.details : local.details,
            // The local art direction stays in control for the curated trending collection.
            image: local.trending ? local.image : (row.image?.trim() || local.image),
            tag: local.tag || row.tag || undefined
          };
        });

        validRows.forEach(row => {
          if (localBySlug.has(row.slug)) return;
          merged.push({
            slug: row.slug,
            name: row.name.trim(),
            category: row.category.trim(),
            price: Number(row.price),
            color: row.color?.trim() || "As shown",
            description: row.description ?? "",
            details: row.details ?? [],
            image: row.image?.trim() || fallbackProducts[0].image,
            ...(row.tag ? { tag: row.tag } : {}),
            trending: false
          });
        });

        merged.sort((a, b) => {
          if (a.trending && b.trending) return (a.trendRank ?? 999) - (b.trendRank ?? 999);
          if (a.trending) return -1;
          if (b.trending) return 1;
          return 0;
        });

        setProducts(merged);
        setIsLive(true);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("AURELLE catalogue fallback is active:", error);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  return (
    <CatalogContext.Provider value={{ products, isLive }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("useCatalog must be used inside CatalogProvider");
  return value;
}

import React, { Suspense } from "react";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";

export const metadata = {
  title: "Products — MAKORA 360",
  description:
    "Browse MAKORA 360 Our Designs and Customised Designs across 3D printing, cups & bottles, photo frames, and wooden personalised products.",
};

async function ProductsPageInner({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  return <ProductsCatalogClient initialCategory={params.category} />;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream pt-40 text-center font-mono text-xs uppercase tracking-[0.2em] text-forest">
          Loading studio catalogue...
        </div>
      }
    >
      <ProductsPageInner searchParams={searchParams} />
    </Suspense>
  );
}

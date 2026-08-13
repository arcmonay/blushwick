import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { ShopFilters } from "@/components/ShopFilters";
import {
  getCollections,
  getProducts,
  getProductsByCollection,
  searchProducts,
} from "@/lib/products";

export const metadata = {
  title: "Outdoor",
  description:
    "Browse Blushwick outdoor furniture — chaises, sofas, dining, umbrellas, hammocks, and bundles.",
};

type Props = {
  searchParams: Promise<{ collection?: string; q?: string }>;
};

export default async function ShopPage({ searchParams }: Props) {
  const { collection, q } = await searchParams;
  const collections = getCollections();

  let products = q ? searchProducts(q) : getProducts();
  if (collection && collection !== "all") {
    const inCollection = new Set(
      getProductsByCollection(collection).map((p) => p.id),
    );
    products = products.filter((p) => inCollection.has(p.id));
  }

  return (
    <div className="plp">
      <aside className="plp-nav">
        <Suspense fallback={null}>
          <ShopFilters collections={collections} />
        </Suspense>
      </aside>
      <div>
        <h1 className="plp-title">All outdoor living</h1>
        <p className="plp-desc">
          The comfort of a living room, built for the patio. Filter by type or
          search the full deck.
        </p>
        <p className="plp-count">
          {products.length} items
          {collection
            ? ` · ${collections.find((c) => c.handle === collection)?.title ?? collection}`
            : ""}
          {q ? ` · “${q}”` : ""}
        </p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

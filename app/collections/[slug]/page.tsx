import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/ProductGrid";
import {
  getCollection,
  getCollections,
  getProductsByCollection,
} from "@/lib/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.handle }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection" };
  return { title: collection.title, description: collection.description };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = getProductsByCollection(slug);

  return (
    <div className="deck" style={{ paddingTop: "2.5rem" }}>
      <p className="mb-4 text-sm italic text-[var(--ink-faint)]">
        <Link href="/shop" className="hover:text-[var(--ink)]">
          The floor
        </Link>
        <span className="mx-2">·</span>
        <span>{collection.title}</span>
      </p>
      <h1 className="font-display deck__title">{collection.title}</h1>
      <p className="mb-10 max-w-md text-[var(--ink-muted)]">
        {collection.description} {products.length} pieces on the deck.
      </p>
      <ProductGrid products={products} />
    </div>
  );
}

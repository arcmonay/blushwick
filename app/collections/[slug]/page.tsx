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
    <div className="plp">
      <aside className="plp-nav">
        <Link href="/shop">All outdoor</Link>
        {getCollections().map((c) => (
          <Link
            key={c.handle}
            href={`/collections/${c.handle}`}
            className={c.handle === slug ? "is-active" : ""}
          >
            {c.title}
          </Link>
        ))}
      </aside>
      <div>
        <h1 className="plp-title">{collection.title}</h1>
        <p className="plp-desc">{collection.description}</p>
        <p className="plp-count">{products.length} items</p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

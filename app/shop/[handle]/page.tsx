import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductVisual } from "@/components/ProductVisual";
import {
  formatMoney,
  getCollection,
  getProduct,
  getProducts,
  getProductsByCollection,
} from "@/lib/products";

type Params = Promise<{ handle: string }>;

export function generateStaticParams() {
  return getProducts().map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Product" };
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const collection = getCollection(product.collection);
  const related = getProductsByCollection(product.collection)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const shortTitle = product.title.replace("Blushwick ", "");

  return (
    <>
      <article className="poster" style={{ minHeight: "auto", paddingBottom: "3rem" }}>
        <div className="polaroid polaroid--hero" style={{ maxWidth: "28rem" }}>
          <ProductVisual product={product} priority className="!aspect-[4/5] !border-0" />
        </div>
        <div className="poster__copy" style={{ paddingTop: 0 }}>
          {collection ? (
            <p className="eyebrow">
              <Link href={`/collections/${collection.handle}`}>{collection.title}</Link>
            </p>
          ) : null}
          <h1 className="font-display poster__title" style={{ fontSize: "clamp(2.4rem, 6vw, 4.2rem)" }}>
            {shortTitle}
          </h1>
          <p className="mt-4 text-xl">
            {formatMoney(product.price)}
            {product.compareAtPrice ? (
              <span className="ml-3 text-base text-[var(--ink-faint)] line-through">
                {formatMoney(product.compareAtPrice)}
              </span>
            ) : null}
          </p>
          <p className="poster__lede">{product.description}</p>
          <ul className="mt-8 space-y-2 text-sm">
            {[
              ["Material", product.material],
              ["Size", product.size],
              ["Finish", product.finish],
              ["Detail", product.highlight],
              ["Weight", `${product.weightLbs} lb`],
              ["SKU", product.sku],
            ].map(([label, value]) => (
              <li key={label} className="flex justify-between gap-4 border-b border-dashed border-[var(--line)] py-2">
                <span className="italic text-[var(--ink-faint)]">{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
          <div className="mt-2">
            <AddToCartButton handle={product.handle} />
          </div>
        </div>
      </article>
      {related.length ? (
        <section className="deck">
          <h2 className="font-display deck__title">Also on this deck</h2>
          <ProductGrid products={related} />
        </section>
      ) : null}
    </>
  );
}

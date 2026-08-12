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
      <article className="pdp">
        <ProductVisual product={product} priority />
        <div>
          <p className="cell-brand">
            {collection ? (
              <Link href={`/collections/${collection.handle}`}>{collection.title}</Link>
            ) : (
              "Blushwick"
            )}
          </p>
          <h1>{shortTitle}</h1>
          <p className="pdp-price">
            {formatMoney(product.price)}
            {product.compareAtPrice ? (
              <span className="ml-3 text-[var(--ink-faint)] line-through">
                {formatMoney(product.compareAtPrice)}
              </span>
            ) : null}
          </p>
          <p className="pdp-copy">{product.description}</p>
          <ul className="pdp-specs">
            {[
              ["Material", product.material],
              ["Size", product.size],
              ["Finish", product.finish],
              ["Detail", product.highlight],
              ["Weight", `${product.weightLbs} lb`],
              ["SKU", product.sku],
            ].map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
          <AddToCartButton handle={product.handle} />
        </div>
      </article>
      {related.length ? (
        <section className="catalog">
          <p className="plp-count">Also in {collection?.title ?? "this collection"}</p>
          <ProductGrid products={related} />
        </section>
      ) : null}
    </>
  );
}

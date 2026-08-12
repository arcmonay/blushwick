import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { getCollections, getFeaturedProducts, getProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const hero = featured[0];
  const rest = featured.slice(1);
  const collections = getCollections();
  const total = getProducts().length;

  return (
    <>
      {hero ? (
        <section className="feature">
          <Link href={`/shop/${hero.handle}`} className="feature__media">
            <ProductVisual product={hero} priority className="!aspect-[16/9] md:!aspect-[21/9]" />
          </Link>
          <div className="feature__caption">
            <p>Featured</p>
            <h1 className="font-display">{hero.title.replace("Blushwick ", "")}</h1>
            <Link href="/shop">Shop now</Link>
          </div>
        </section>
      ) : null}

      <section className="strip">
        {collections.map((c) => (
          <Link key={c.handle} href={`/collections/${c.handle}`}>
            {c.title}
          </Link>
        ))}
        <Link href="/shop">{total} products</Link>
      </section>

      <section className="catalog">
        <div className="product-grid">
          {rest.map((product) => (
            <Link key={product.id} href={`/shop/${product.handle}`} className="cell">
              <ProductVisual product={product} />
              <p className="cell-brand">Blushwick</p>
              <p className="cell-name">{product.title.replace("Blushwick ", "")}</p>
              <p className="cell-price">${product.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

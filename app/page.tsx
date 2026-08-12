import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { getCollections, getFeaturedProducts, getProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts(7);
  const hero = featured[0];
  const rest = featured.slice(1);
  const collections = getCollections();
  const total = getProducts().length;

  return (
    <>
      <section className="poster">
        <p className="poster__ghost" aria-hidden>
          BLUSHWICK
        </p>
        <div className="poster__copy">
          <p className="eyebrow">Open air, 2025</p>
          <h1 className="font-display poster__title">
            Do nothing
            <br />
            outside.
          </h1>
          <p className="poster__lede">
            Chaises, umbrellas, and the little table that holds the spritz.
            Furniture for afternoons that refuse to end.
          </p>
          <Link href="/shop" className="ticket">
            Lie down on the floor →
          </Link>
        </div>
        {hero ? (
          <Link href={`/shop/${hero.handle}`} className="polaroid polaroid--hero">
            <ProductVisual product={hero} priority className="!aspect-[4/5] !border-0" />
            <span>{hero.title.replace("Blushwick ", "")}</span>
          </Link>
        ) : null}
      </section>

      <section className="tape">
        <div className="tape__head">
          <h2 className="font-display text-3xl tracking-tight md:text-4xl">
            Walk the deck
          </h2>
          <Link href="/shop" className="text-sm text-[var(--copper)]">
            {total} pieces →
          </Link>
        </div>
        <div className="tape__row">
          {collections.map((c, i) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className={`polaroid polaroid--card rot-${(i % 5) + 1}`}
            >
              <strong className="font-display text-2xl leading-none">{c.title}</strong>
              <em>{c.description}</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="deck">
        <h2 className="font-display deck__title">
          Already in the sun
        </h2>
        <div className="deck__grid">
          {rest.map((product, i) => (
            <Link
              key={product.id}
              href={`/shop/${product.handle}`}
              className={`deck__item ${i % 2 ? "deck__item--drop" : ""}`}
            >
              <ProductVisual product={product} />
              <p className="mt-3 font-display text-2xl leading-snug">
                {product.title.replace("Blushwick ", "")}
              </p>
              <p className="text-sm text-[var(--ink-muted)]">
                ${product.price}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

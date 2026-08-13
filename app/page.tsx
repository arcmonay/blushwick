import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { getCollections, getFeaturedProducts, getProducts } from "@/lib/products";

const roomImages: Record<string, string> = {
  chaises: "/hero.webp",
  sofas: "/products/blushwick-linen-loveseat-22.webp",
  dining: "/products/blushwick-spritz-bistro-set-39.webp",
  umbrellas: "/products/blushwick-citrus-pool-lounger-2.webp",
  hammocks: "/products/blushwick-breeze-rope-hammock-71.webp",
  bundles: "/products/blushwick-coral-patio-bundle-98.webp",
};

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const collections = getCollections().filter((c) =>
    ["chaises", "sofas", "dining", "umbrellas", "hammocks", "bundles"].includes(
      c.handle,
    ),
  );
  const total = getProducts().length;

  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <Image
            src="/hero.webp"
            alt="Outdoor chaise lounges on a sunlit patio deck"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_65%]"
          />
        </div>
        <div className="hero__veil" aria-hidden />
        <div className="hero__copy">
          <h1>Outdoor living, finally comfortable</h1>
          <p>
            The beauty of being outside with the comfort of a living room.
            Chaises, sofas, shade, and dining — {total} pieces for the patio.
          </p>
          <Link href="/shop" className="btn btn--light">
            Shop outdoor
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <p className="section__eyebrow">Shop by type</p>
          <h2 className="section__title">Build your outdoor room</h2>
          <p className="section__lede">
            Start with how you sit, eat, and take shade — then fill in the rest.
          </p>
        </div>
        <div className="room-grid">
          {collections.slice(0, 3).map((c) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className="room-card"
            >
              <Image
                src={roomImages[c.handle] ?? "/hero.webp"}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="room-card__label">{c.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section__head">
          <p className="section__eyebrow">Top sellers</p>
          <h2 className="section__title">Shop bestsellers</h2>
          <p className="section__lede">
            Patio favorites from the current Blushwick catalog.
          </p>
        </div>
        <ProductGrid products={featured} />
        <div style={{ marginTop: "2rem" }}>
          <Link href="/shop" className="btn">
            Shop all outdoor
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section__head">
          <p className="section__eyebrow">More to explore</p>
          <h2 className="section__title">Shade, swings, and sets</h2>
        </div>
        <div className="room-grid">
          {collections.slice(3, 6).map((c) => (
            <Link
              key={c.handle}
              href={`/collections/${c.handle}`}
              className="room-card"
            >
              <Image
                src={roomImages[c.handle] ?? "/hero.webp"}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="room-card__label">{c.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="trust">
        <div className="trust__inner">
          <h2 className="section__title">Why shop Blushwick</h2>
          <div className="trust__grid">
            <div className="trust__item">
              <h3>Outdoor furniture at fair prices</h3>
              <p>
                Patio pieces specified for sun, splash, and everyday lounging —
                without showroom markup theater.
              </p>
            </div>
            <div className="trust__item">
              <h3>Matched patio sets</h3>
              <p>
                Bundles and shared finishes so a chaise, table, and umbrella
                read as one outdoor room.
              </p>
            </div>
            <div className="trust__item">
              <h3>Shopify-ready catalog</h3>
              <p>
                Import the product CSV when you are ready to sell. Until then,
                the shop and cart run locally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

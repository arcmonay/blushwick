import Image from "next/image";
import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { getCollections, getFeaturedProducts, getProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const collections = getCollections();
  const total = getProducts().length;

  return (
    <>
      <section className="feature">
        <Link href="/shop" className="feature__media">
          <div className="relative aspect-[16/9] overflow-hidden bg-[#f4f4f4] md:aspect-[21/9]">
            <Image
              src="/hero.webp"
              alt="Striped chaise lounges on a sun deck at golden hour"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_70%]"
            />
          </div>
        </Link>
        <div className="feature__caption">
          <p>The chaise edit</p>
          <h1 className="font-display">Out here, all day</h1>
          <Link href="/shop">Shop now</Link>
        </div>
      </section>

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
          {featured.map((product) => (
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

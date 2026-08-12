import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-foot__grid">
        <div>
          <p>Shop</p>
          <Link href="/shop">Everything else</Link>
          <Link href="/collections/chaises">Chaises</Link>
          <Link href="/collections/sofas">Sofas</Link>
          <Link href="/collections/dining">Dining</Link>
          <Link href="/collections/umbrellas">Umbrellas</Link>
        </div>
        <div>
          <p>Company</p>
          <Link href="/garden">The yard</Link>
          <Link href="/about">About</Link>
          <Link href="/cart">Shopping bag</Link>
        </div>
        <div>
          <p>Catalog</p>
          <span>Shopify CSV import</span>
          <span>data/shopify-products.csv</span>
        </div>
        <div>
          <p>Country</p>
          <span>United States</span>
          <span>English</span>
        </div>
      </div>
      <p className="site-foot__copy">© 2025 Blushwick</p>
    </footer>
  );
}

import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-foot__inner">
        <div className="site-foot__newsletter">
          <div>
            <h2>New outdoor drops, straight to your inbox</h2>
            <p>
              Patio sets, shade, and seasonal finishes. Unsubscribe anytime.
            </p>
          </div>
          <Link href="/shop" className="btn btn--light">
            Browse the catalog
          </Link>
        </div>

        <div className="site-foot__grid">
          <div>
            <p>Shop</p>
            <Link href="/shop">All outdoor</Link>
            <Link href="/collections/chaises">Chaise lounges</Link>
            <Link href="/collections/sofas">Outdoor sofas</Link>
            <Link href="/collections/dining">Dining sets</Link>
            <Link href="/collections/umbrellas">Umbrellas & shade</Link>
          </div>
          <div>
            <p>Explore</p>
            <Link href="/garden">Outdoor living</Link>
            <Link href="/collections/bundles">Patio bundles</Link>
            <Link href="/collections/hammocks">Hammocks & swings</Link>
            <Link href="/about">About Blushwick</Link>
          </div>
          <div>
            <p>Help</p>
            <Link href="/cart">Cart</Link>
            <span>Shopify-ready CSV import</span>
            <span>data/shopify-products.csv</span>
          </div>
          <div>
            <p>Region</p>
            <span>United States</span>
            <span>English</span>
          </div>
        </div>

        <p className="site-foot__copy">© 2025 Blushwick</p>
      </div>
    </footer>
  );
}

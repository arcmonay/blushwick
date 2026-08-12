import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo width={56} height={56} />
            <p className="font-display text-3xl font-semibold tracking-tight">
              Blush<span className="text-[var(--copper)]">wick</span>
            </p>
          </div>
          <p className="mt-3 max-w-sm text-[var(--ink-muted)] leading-relaxed">
            Patio furniture for slow afternoons—chaises, umbrellas, and the
            little table that holds the spritz.
          </p>
        </div>
        <div>
          <p className="eyebrow">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
            <li>
              <Link href="/shop" className="hover:text-[var(--ink)]">
                All products
              </Link>
            </li>
            <li>
              <Link href="/collections/chaises" className="hover:text-[var(--ink)]">
                Chaise lounges
              </Link>
            </li>
            <li>
              <Link href="/collections/sofas" className="hover:text-[var(--ink)]">
                Outdoor sofas
              </Link>
            </li>
            <li>
              <Link href="/collections/bundles" className="hover:text-[var(--ink)]">
                Patio bundles
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
            <li>
              <Link href="/garden" className="hover:text-[var(--ink)]">
                The yard
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[var(--ink)]">
                About
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        <div className="container flex flex-col gap-2 py-5 text-xs text-[var(--ink-faint)] sm:flex-row sm:justify-between">
          <p>© 2025 Blushwick. Built for Shopify catalog import.</p>
          <p>Made for patios, pools, and doing nothing.</p>
        </div>
      </div>
    </footer>
  );
}

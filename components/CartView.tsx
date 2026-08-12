"use client";

import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { useCart } from "@/lib/cart-context";
import { formatMoney } from "@/lib/products-client";

export function CartView() {
  const { items, subtotal, setQuantity, removeItem, clear } = useCart();

  if (!items.length) {
    return (
      <div className="max-w-md">
        <p className="text-lg text-[var(--ink-muted)]">
          Nothing in here yet. Steal a chaise from the floor.
        </p>
        <Link href="/shop" className="ticket">
          Walk the floor →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="space-y-8">
        {items.map(({ product, quantity }) => (
          <div
            key={product.handle}
            className="grid grid-cols-[7rem_1fr] gap-4 sm:grid-cols-[9rem_1fr_auto]"
          >
            <div className="polaroid !p-2">
              <ProductVisual product={product} className="!aspect-square !border-0" />
            </div>
            <div className="min-w-0">
              <Link
                href={`/shop/${product.handle}`}
                className="font-display text-2xl leading-snug tracking-tight hover:text-[var(--copper)]"
              >
                {product.title.replace("Blushwick ", "")}
              </Link>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                {formatMoney(product.price)}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <label className="text-xs uppercase tracking-[0.12em] text-[var(--ink-faint)]">
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(product.handle, Number(e.target.value))
                    }
                    className="ml-2 w-16 border-0 border-b border-[var(--line)] bg-transparent px-1 py-1 text-sm"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(product.handle)}
                  className="text-xs italic text-[var(--ink-faint)] hover:text-[var(--copper)]"
                >
                  Take it out
                </button>
              </div>
            </div>
            <p className="hidden text-right font-semibold sm:block">
              {formatMoney(product.price * quantity)}
            </p>
          </div>
        ))}
      </div>

      <aside className="h-fit">
        <h2 className="font-display text-3xl tracking-tight">The tally</h2>
        <div className="mt-6 flex justify-between border-b border-dashed border-[var(--line)] pb-3 text-sm">
          <span className="italic text-[var(--ink-muted)]">Subtotal</span>
          <span className="font-semibold">{formatMoney(subtotal)}</span>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[var(--ink-faint)]">
          Checkout connects to Shopify once your store credentials are set. Until
          then, the bag lives in this browser.
        </p>
        <button type="button" className="ticket mt-6 w-full text-center" disabled>
          Checkout via Shopify
        </button>
        <button type="button" onClick={clear} className="mt-4 block text-sm italic text-[var(--ink-faint)]">
          Empty the bag
        </button>
        <Link href="/shop" className="mt-4 block text-sm text-[var(--copper)]">
          Keep walking the floor →
        </Link>
      </aside>
    </div>
  );
}

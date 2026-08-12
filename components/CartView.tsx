"use client";

import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { useCart } from "@/lib/cart-context";
import { formatMoney } from "@/lib/products-client";

export function CartView() {
  const { items, subtotal, setQuantity, removeItem, clear } = useCart();

  if (!items.length) {
    return (
      <div>
        <p>Your shopping bag is empty.</p>
        <Link href="/shop" className="bag-btn" style={{ maxWidth: "16rem", marginTop: "1.5rem" }}>
          Continue shopping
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
            <ProductVisual product={product} className="!aspect-square" />
            <div className="min-w-0">
              <p className="cell-brand">Blushwick</p>
              <Link href={`/shop/${product.handle}`} className="cell-name block">
                {product.title.replace("Blushwick ", "")}
              </Link>
              <p className="cell-price">{formatMoney(product.price)}</p>
              <div className="mt-3 flex items-center gap-3">
                <label className="cell-brand">
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(product.handle, Number(e.target.value))
                    }
                    className="ml-2 w-14 border-0 border-b border-[#111] bg-transparent px-1 py-1 text-[13px]"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(product.handle)}
                  className="cell-brand text-[var(--ink-muted)]"
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="hidden text-right text-[13px] sm:block">
              {formatMoney(product.price * quantity)}
            </p>
          </div>
        ))}
      </div>

      <aside className="h-fit">
        <p className="cell-brand">Order summary</p>
        <div className="mt-4 flex justify-between border-b border-[var(--line)] pb-3 text-[13px]">
          <span>Subtotal</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
        <p className="mt-4 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-faint)]">
          Checkout connects to Shopify once your store credentials are set. Until
          then, the bag lives in this browser.
        </p>
        <button type="button" className="bag-btn" disabled>
          Checkout
        </button>
        <button
          type="button"
          onClick={clear}
          className="mt-4 block text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]"
        >
          Empty bag
        </button>
      </aside>
    </div>
  );
}

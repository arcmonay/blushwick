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
        <p>Your cart is empty.</p>
        <Link href="/shop" className="btn" style={{ marginTop: "1.25rem" }}>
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
            <ProductVisual product={product} />
            <div className="min-w-0">
              <Link
                href={`/shop/${product.handle}`}
                className="product-card__name block"
              >
                {product.title.replace("Blushwick ", "")}
              </Link>
              <p className="product-card__price">{formatMoney(product.price)}</p>
              <div className="mt-3 flex items-center gap-3">
                <label className="text-sm text-[var(--ink-muted)]">
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(product.handle, Number(e.target.value))
                    }
                    className="ml-2 w-14 border border-[var(--line)] bg-[var(--surface)] px-2 py-1"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => removeItem(product.handle)}
                  className="text-sm text-[var(--ink-muted)]"
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="hidden text-right text-sm font-semibold sm:block">
              {formatMoney(product.price * quantity)}
            </p>
          </div>
        ))}
      </div>

      <aside className="h-fit border border-[var(--line)] bg-[var(--surface)] p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
          Order summary
        </p>
        <div className="mt-4 flex justify-between border-b border-[var(--line)] pb-3 text-sm">
          <span>Subtotal</span>
          <span className="font-semibold">{formatMoney(subtotal)}</span>
        </div>
        <p className="mt-4 text-sm text-[var(--ink-muted)]">
          Checkout connects to Shopify once store credentials are set. Until
          then, the cart lives in this browser.
        </p>
        <button type="button" className="btn btn--block" disabled>
          Checkout
        </button>
        <button
          type="button"
          onClick={clear}
          className="mt-4 block text-sm text-[var(--ink-muted)]"
        >
          Empty cart
        </button>
      </aside>
    </div>
  );
}

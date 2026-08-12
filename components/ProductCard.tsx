import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { formatMoney } from "@/lib/products";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <div className="polaroid">
        <ProductVisual product={product} className="!aspect-[4/5] !border-0" />
        <h3 className="font-display text-2xl leading-snug tracking-tight">
          {product.title.replace("Blushwick ", "")}
        </h3>
        <p className="text-sm text-[var(--ink-muted)]">{formatMoney(product.price)}</p>
      </div>
    </Link>
  );
}

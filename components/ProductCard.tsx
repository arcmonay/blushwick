import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { formatMoney } from "@/lib/products";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.handle}`} className="cell">
      <ProductVisual product={product} />
      <p className="cell-brand">Blushwick</p>
      <p className="cell-name">{product.title.replace("Blushwick ", "")}</p>
      <p className="cell-price">{formatMoney(product.price)}</p>
    </Link>
  );
}

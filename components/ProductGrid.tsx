import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <p className="max-w-md text-[var(--ink-muted)]">
        Nothing on this part of the floor. Try another collection.
      </p>
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {products.map((product, i) => (
        <div key={product.id} className={i % 2 ? "sm:mt-16" : ""}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

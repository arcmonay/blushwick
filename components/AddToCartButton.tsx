"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";

export function AddToCartButton({
  handle,
  className = "",
}: {
  handle: string;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={`btn btn--block ${className}`.trim()}
      style={{ marginTop: "1.5rem" }}
      onClick={() => {
        addItem(handle);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}

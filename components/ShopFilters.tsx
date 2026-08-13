"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Collection } from "@/lib/types";

export function ShopFilters({ collections }: { collections: Collection[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("collection") ?? "all";
  const q = params.get("q") ?? "";

  function update(next: { collection?: string; q?: string }) {
    const sp = new URLSearchParams(params.toString());
    const collection = next.collection ?? active;
    const query = next.q ?? q;
    if (!collection || collection === "all") sp.delete("collection");
    else sp.set("collection", collection);
    if (!query) sp.delete("q");
    else sp.set("q", query);
    router.push(`/shop?${sp.toString()}`);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => update({ collection: "all" })}
        className={active === "all" ? "is-active" : ""}
      >
        All outdoor
      </button>
      {collections.map((c) => (
        <button
          key={c.handle}
          type="button"
          onClick={() => update({ collection: c.handle })}
          className={active === c.handle ? "is-active" : ""}
        >
          {c.title}
        </button>
      ))}
      <label className="mt-2 block w-full">
        <span className="sr-only">Search products</span>
        <input
          type="search"
          defaultValue={q}
          placeholder="Search"
          onChange={(e) => update({ q: e.target.value })}
          className="plp-search"
        />
      </label>
    </>
  );
}

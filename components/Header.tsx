"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/lib/cart-context";

const links = [
  { href: "/shop", label: "The floor" },
  { href: "/collections/chaises", label: "Lie down" },
  { href: "/collections/sofas", label: "Sit" },
  { href: "/garden", label: "The yard" },
  { href: "/about", label: "Who" },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <aside className="site-rail">
      <Link href="/" className="rail-brand">
        <BrandLogo width={88} height={88} priority />
        <span className="font-display text-[1.65rem] leading-none tracking-tight">
          Blush
          <br />
          <span className="text-[var(--copper)]">wick</span>
        </span>
      </Link>

      <nav className="rail-nav">
        {links.map((link) => {
          const active =
            pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rail-link ${active ? "is-active" : ""}`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <Link href="/cart" className="rail-cart">
        Bag{count > 0 ? ` · ${count}` : ""}
      </Link>
    </aside>
  );
}

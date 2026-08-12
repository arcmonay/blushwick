"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/lib/cart-context";

const left = [
  { href: "/collections/chaises", label: "Chaises" },
  { href: "/collections/sofas", label: "Sofas" },
  { href: "/collections/dining", label: "Dining" },
  { href: "/shop", label: "Everything else" },
];

const right = [
  { href: "/garden", label: "The yard" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setSearchOpen(false);
  }

  return (
    <header className="topbar">
      <div className="topbar__row">
        <button
          type="button"
          className="topbar__menu"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
        >
          Menu
        </button>

        <nav className="topbar__left">
          {left.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "is-active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="wordmark">
          <BrandLogo width={22} height={22} priority />
          Blushwick
        </Link>

        <nav className="topbar__right">
          {right.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "is-active" : ""}
            >
              {link.label}
            </Link>
          ))}
          <button type="button" onClick={() => setSearchOpen((v) => !v)}>
            Search
          </button>
          <Link
            href="/cart"
            className={`bag-link ${pathname === "/cart" ? "is-active" : ""}`}
          >
            Shopping bag{count > 0 ? ` (${count})` : ""}
          </Link>
        </nav>
      </div>

      {menuOpen ? (
        <nav className="topbar__drawer">
          {[...left, ...right, { href: "/cart", label: "Shopping bag" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={isActive(link.href) ? "is-active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}

      {searchOpen ? (
        <form className="topbar__search" onSubmit={onSearch}>
          <label className="sr-only" htmlFor="site-search">
            Search
          </label>
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            autoFocus
          />
        </form>
      ) : null}
    </header>
  );
}

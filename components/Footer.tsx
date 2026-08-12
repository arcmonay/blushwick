import Link from "next/link";

export function Footer() {
  return (
    <footer className="yard-foot">
      <p className="font-display yard-foot__mark">
        Blush<span>wick</span>
      </p>
      <div className="yard-foot__links">
        <Link href="/shop">The floor</Link>
        <Link href="/collections/chaises">Chaises</Link>
        <Link href="/garden">The yard</Link>
        <Link href="/about">Who</Link>
        <Link href="/cart">Bag</Link>
      </div>
      <p className="yard-foot__copy">© 2025 Blushwick. Made for patios, pools, and doing nothing.</p>
    </footer>
  );
}

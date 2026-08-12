import { CartView } from "@/components/CartView";

export const metadata = { title: "Bag" };

export default function CartPage() {
  return (
    <div className="deck" style={{ paddingTop: "2.5rem" }}>
      <h1 className="font-display deck__title">The bag</h1>
      <CartView />
    </div>
  );
}

import { CartView } from "@/components/CartView";

export const metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="page" style={{ maxWidth: 1100 }}>
      <h1>Cart</h1>
      <CartView />
    </div>
  );
}

import { CartView } from "@/components/CartView";

export const metadata = { title: "Shopping bag" };

export default function CartPage() {
  return (
    <div className="page">
      <p className="cell-brand">Shopping bag</p>
      <h1 className="font-display">Shopping bag</h1>
      <CartView />
    </div>
  );
}

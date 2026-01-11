import { useMemo } from "react";

export default function TotalPrice() {
  const cart = [
    { price: 10, qty: 2 },
    { price: 5, qty: 3 },
  ];

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  return <h3>Total: {total}</h3>;
}

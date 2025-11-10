"use client";
import { useState } from "react";

const PRODUCTS = [
  { name: "T-shirt", price: 19.99 },
  { name: "Mug", price: 9.99 },
];

export default function Page() {
  const [cart, setCart] = useState([]);

  const total = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const add = (p) =>
    setCart((c) =>
      c.find((i) => i.name === p.name)
        ? c.map((i) =>
            i.name === p.name ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...c, { ...p, quantity: 1 }]
    );

  const checkout = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE}/create-checkout-session`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      }
    );
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

  return (
    <div>
      {PRODUCTS.map((p) => (
        <div key={p.name}>
          {p.name} - ${p.price}
          <button onClick={() => add(p)}>Add</button>
        </div>
      ))}
      <h2>Total Price : ${total}</h2>
      <button disabled={!cart.length} onClick={checkout}>
        Checkout
      </button>
    </div>
  );
}

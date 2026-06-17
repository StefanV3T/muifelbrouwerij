"use client";

import { useCart } from "../providers/CartProvider";
import { useToast } from "./Toast";

interface Props {
  productKey: string;
  title: string;
  qty?: number;
  large?: boolean;
}

export default function AddToCartButton({ productKey, title, qty = 1, large }: Props) {
  const { addItem } = useCart();
  const { toast } = useToast();

  if (large) {
    return (
      <button
        className={`btn btn--lg`}
        onClick={() => {
          addItem(productKey, qty);
          toast(`${qty}× ${title} toegevoegd aan je mandje`);
        }}
      >
        In mandje <span className="arr">→</span>
      </button>
    );
  }

  return (
    <button
      className="add-btn"
      aria-label={`${title} toevoegen`}
      onClick={() => {
        addItem(productKey, qty);
        toast(`${title} toegevoegd aan je mandje`);
      }}
    >
      +
    </button>
  );
}

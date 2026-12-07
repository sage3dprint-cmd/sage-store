
"use client";

import { useCart } from "../context/CartContext";
import { useState } from "react";

type Props = {
  productId: string;
  name: string;
  price: number;
  symbol: string;
  color?: string;
};

export default function AddToCartButton({
  productId,
  name,
  price,
  symbol,
  color,
}: Props) {
  const { addToCart, totalItems } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        addToCart({
          id: productId,
          name,
          price,
          symbol,
          color,
        });

        setAdded(true);

        setTimeout(() => {
          setAdded(false);
        }, 2000);
      }}
      className="mt-8 w-full bg-[#263B20] px-8 py-4 text-white transition hover:bg-[#49663A]"
    >
      {added ? `ADDED TO CART ✓ (${totalItems})` : "ADD TO CART"}
    </button>
  );
}

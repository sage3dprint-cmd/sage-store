
"use client";

import { useState } from "react";
import AddToCartButton from "./AddToCartButton";

const colors = [
  { name: "Ivory", hex: "#E9E3D5" },
  { name: "Black", hex: "#222222" },
  { name: "Olive", hex: "#66704C" },
  { name: "Terracotta", hex: "#B76E50" },
  { name: "Grey", hex: "#92928C" },
  { name: "White", hex: "#FFFFFF" },
];

type Props = {
  productId: string;
  name: string;
  price: number;
  symbol: string;
};

export default function ProductOptions({
  productId,
  name,
  price,
  symbol,
}: Props) {
  const [selectedColor, setSelectedColor] = useState("Ivory");

  return (
    <div className="mt-8">
      <p className="mb-4 text-sm">
        {productId === "aura-lamp"
          ? "Base colour:"
          : "Product colour:"}{" "}
        <span className="font-semibold">{selectedColor}</span>
      </p>

      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            type="button"
            onClick={() => setSelectedColor(color.name)}
            aria-label={`Select ${color.name}`}
            aria-pressed={selectedColor === color.name}
            className={`h-9 w-9 rounded-full border-2 transition ${
              selectedColor === color.name
                ? "border-[#263B20] ring-2 ring-[#263B20] ring-offset-2"
                : "border-[#D8D5C9]"
            }`}
            style={{ backgroundColor: color.hex }}
          />
        ))}
      </div>

      <AddToCartButton
        productId={productId}
        name={name}
        price={price}
        symbol={symbol}
        color={selectedColor}
      />
    </div>
  );
}

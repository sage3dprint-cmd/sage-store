
"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { useCart } from "../context/CartContext";

export default function CartLink() {
  const { totalItems } = useCart();
  const locale = useLocale();

  return (
    <Link
      href={`/${locale}/cart`}
      className="border border-[#263B20] px-5 py-3 text-sm transition hover:bg-[#263B20] hover:text-white"
    >
      Cart ({totalItems})
    </Link>
  );
}

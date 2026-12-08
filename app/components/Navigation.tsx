
"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import CartLink from "./CartLink";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const locale = useLocale();
  const pathname = usePathname();

const getLanguageHref = (newLocale: string) => {
  const pathWithoutLocale = pathname.replace(/^\/(en|sl)(?=\/|$)/, "");
  return `/${newLocale}${pathWithoutLocale}`;
};
  const nav = useTranslations("Navigation");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-[100] flex items-center justify-between bg-[#F5F3EC] px-6 py-6 text-[#263B20] shadow-sm md:px-16">
      <Link href={`/${locale}`} className="flex items-center gap-2">
  <Image
    src="/images/sage-symbol-transparent.png"
    alt="SAGE logo"
    width={46}
    height={46}
    className="h-11 w-11 object-contain"
  />

  <div>
    <h1 className="text-3xl font-bold tracking-widest">SAGE</h1>
    <p className="text-xs tracking-[0.25em]">
      3D PRINTING & DESIGN
    </p>
  </div>
</Link>

      <div className="hidden items-center gap-8 md:flex">
        <Link href={`/${locale}`}>{nav("home")}</Link>
        <Link href={`/${locale}/shop`}>{nav("shop")}</Link>
        <Link href={`/${locale}/custom-3d-printing`}>
          {nav("custom")}
        </Link>
        <Link href={`/${locale}/about`}>{nav("about")}</Link>
        <Link href={`/${locale}/contact`}>{nav("contact")}</Link>
        <Link href={`/${locale}/shipping-returns`}>
          {locale === "sl" ? "Dostava in vračila" : "Shipping & Returns"}
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Link href={getLanguageHref("en")} className={locale === "en" ? "font-bold underline" : "opacity-60"}>
            EN
          </Link>
          <span>|</span>
         <Link href={getLanguageHref("sl")} className={locale === "sl" ? "font-bold underline" : "opacity-60"}>
            SI
          </Link>
        </div>

        <CartLink />

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-5 border-t border-[#EAE7DE] bg-[#F5F3EC] px-6 py-6 shadow-lg md:hidden">
          <Link href={`/${locale}`} onClick={() => setMenuOpen(false)}>
  {nav("home")}
</Link>
          <Link href={`/${locale}/shop`} onClick={() => setMenuOpen(false)}>
            {nav("shop")}
          </Link>
          <Link href={`/${locale}/custom-3d-printing`} onClick={() => setMenuOpen(false)}>
            {nav("custom")}
          </Link>
          <Link href={`/${locale}/about`} onClick={() => setMenuOpen(false)}>
            {nav("about")}
          </Link>
          <Link href={`/${locale}/contact`} onClick={() => setMenuOpen(false)}>
            {nav("contact")}
          </Link>
          <Link href={`/${locale}/shipping-returns`} onClick={() => setMenuOpen(false)}>
            {locale === "sl" ? "Dostava in vračila" : "Shipping & Returns"}
          </Link>
        </div>
      )}
    </nav>
  );
}

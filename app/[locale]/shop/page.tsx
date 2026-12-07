
"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import Navigation from "../../components/Navigation";

export default function ShopPage() {
  const locale = useLocale();
  const t = useTranslations("Home");

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">
      <Navigation />

      <section className="px-6 py-20 md:px-16">
        <p className="text-sm tracking-[0.3em]">
          SAGE COLLECTION
        </p>

        <h1 className="mt-4 text-5xl font-semibold">
          {locale === "sl" ? "Trgovina" : "Shop"}
        </h1>

        <p className="mt-4 max-w-xl text-[#68735F]">
          {t("collectionDescription")}
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Link href={`/${locale}/products/aura-lamp`} className="group">
            <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
              <span className="text-8xl transition group-hover:scale-110">◉</span>
            </div>
            <p className="mt-5 text-xs tracking-widest text-[#68735F]">
              {t("lighting")}
            </p>
            <h2 className="mt-2 text-lg">Aura Lamp</h2>
            <p className="mt-2">59.90 €</p>
          </Link>

          <Link href={`/${locale}/products/watch-stand`} className="group">
            <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
              <span className="text-8xl transition group-hover:scale-110">◇</span>
            </div>
            <p className="mt-5 text-xs tracking-widest text-[#68735F]">
              {t("accessories")}
            </p>
            <h2 className="mt-2 text-lg">Watch Stand</h2>
            <p className="mt-2">24.90 €</p>
          </Link>

          <Link href={`/${locale}/products/sculptural-vase`} className="group">
            <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
              <span className="text-8xl transition group-hover:scale-110">△</span>
            </div>
            <p className="mt-5 text-xs tracking-widest text-[#68735F]">
              {t("homeDecor")}
            </p>
            <h2 className="mt-2 text-lg">Sculptural Vase</h2>
            <p className="mt-2">34.90 €</p>
          </Link>

          <Link href={`/${locale}/products/custom-part`} className="group">
            <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
              <span className="text-8xl transition group-hover:scale-110">⬡</span>
            </div>
            <p className="mt-5 text-xs tracking-widest text-[#68735F]">
              {t("printedParts")}
            </p>
            <h2 className="mt-2 text-lg">Custom Part</h2>
            <p className="mt-2">Request a quote</p>
          </Link>
        </div>
      </section>
    </main>
  );
}

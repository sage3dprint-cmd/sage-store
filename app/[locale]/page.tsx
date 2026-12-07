"use client";

import Link from "next/link";
import Navigation from "../components/Navigation";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
export default function Home() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const nav = useTranslations("Navigation");


  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">

    
<Navigation />


      {/* HERO SECTION */}
      <section className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-16">

        <div>
          <p className="mb-5 text-sm tracking-[0.3em]">
          {t("eyebrow")}
          </p>

          <h2 className="mb-6 text-5xl font-semibold leading-tight md:text-7xl">
           {t("title")}
          </h2>

          <p className="mb-8 max-w-md text-lg text-[#68735F]">
           {t("description")}
          </p>

          <a
            href="#shop"
            className="inline-block bg-[#334C27] px-8 py-4 text-white transition hover:bg-[#49663A]"
          >
          {t("explore")}
          </a>
        </div>

       
<div className="flex min-h-[450px] items-center justify-center p-4 md:min-h-[560px]">
  <Image
    src="/images/sage-logo-transparent.png"
    alt="SAGE 3D Printing and Design"
    width={520}
    height={670}
    priority
    className="h-auto max-h-[520px] w-auto max-w-full object-contain"
  />
</div>


      </section>

    
{/* FEATURED PRODUCTS */}
<section id="shop" className="px-6 py-24 md:px-16">

  <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
    <div>
      <p className="text-sm tracking-[0.3em]">
        SAGE COLLECTION
      </p>

      <h2 className="mt-4 text-4xl font-semibold">
        {locale === "sl" ? "Izbrani izdelki" : "Featured Products"}
      </h2>

      <p className="mt-3 text-[#68735F]">
        {t("collectionDescription")}
      </p>
    </div>

    <a
      href={`/${locale}/shop`}
      className="inline-block border border-[#263B20] px-7 py-3 text-sm transition hover:bg-[#263B20] hover:text-white"
    >
      {locale === "sl" ? "Oglejte si vse izdelke" : "View All Products"}
    </a>
  </div>

  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

    {/* PRODUCT 1 */}
    <a href={`/${locale}/products/aura-lamp`} className="group block">
      <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
        <span className="text-8xl transition duration-500 group-hover:scale-110">◉</span>
      </div>
      <p className="mt-5 text-xs tracking-widest text-[#68735F]">
        {t("lighting")}
      </p>
      <h3 className="mt-2 text-lg">Aura Lamp</h3>
      <p className="mt-2">59.90 €</p>
    </a>

    {/* PRODUCT 2 */}
    <a href={`/${locale}/products/watch-stand`} className="group block">
      <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
        <span className="text-8xl transition duration-500 group-hover:scale-110">◇</span>
      </div>
      <p className="mt-5 text-xs tracking-widest text-[#68735F]">
        {t("accessories")}
      </p>
      <h3 className="mt-2 text-lg">Watch Stand</h3>
      <p className="mt-2">24.90 €</p>
    </a>

    {/* PRODUCT 3 */}
    <a href={`/${locale}/products/sculptural-vase`} className="group block">
      <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
        <span className="text-8xl transition duration-500 group-hover:scale-110">△</span>
      </div>
      <p className="mt-5 text-xs tracking-widest text-[#68735F]">
        {t("homeDecor")}
      </p>
      <h3 className="mt-2 text-lg">Sculptural Vase</h3>
      <p className="mt-2">34.90 €</p>
    </a>

    {/* PRODUCT 4 */}
    <a href={`/${locale}/products/custom-part`} className="group block">
      <div className="flex aspect-[4/5] items-center justify-center bg-[#EAE7DE]">
        <span className="text-8xl transition duration-500 group-hover:scale-110">⬡</span>
      </div>
      <p className="mt-5 text-xs tracking-widest text-[#68735F]">
        {t("printedParts")}
      </p>
      <h3 className="mt-2 text-lg">Custom Part</h3>
      <p className="mt-2">Request a quote</p>
    </a>

  </div>
</section>


      {/* CUSTOM PRINTING */}
      <section
        id="custom"
        className="bg-[#263B20] px-6 py-24 text-center text-white"
      >
        <p className="mb-5 text-sm tracking-[0.3em]">
          YOUR IDEA. OUR TECHNOLOGY.
        </p>

        <h2 className="mb-6 text-4xl font-semibold">
       {t("customTitle")}
        </h2>

        <p className="mx-auto mb-8 max-w-xl text-[#D8DFD2]">
         {t("customDescription")}
        </p>

        <a
          href="/custom-3d-printing"
          className="inline-block bg-[#F5F3EC] px-8 py-4 text-[#263B20]"
        >
         {t("requestQuote")}
        </a>
      </section>

      {/* FOOTER */}
      <footer
        id="about"
        className="px-6 py-12 md:px-16"
      >
        <h2 className="text-3xl font-bold tracking-widest">
          SAGE
        </h2>

        <p className="mt-2 text-sm tracking-widest">
          3D PRINTING & DESIGN
        </p>

        <p id="contact" className="mt-8 text-sm text-[#68735F]">
        {t("footerDescription")}
        </p>

        <p className="mt-8 text-xs text-[#68735F]">
          {t("copyright")}
        </p>
      </footer>

    </main>
  );
}

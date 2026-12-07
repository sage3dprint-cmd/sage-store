
"use client";

import Navigation from "../../components/Navigation";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function ShippingReturnsPage() {
  const locale = useLocale();
  const t = useTranslations("Shipping");

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">
     <Navigation />

      {/* HERO */}
      <section className="px-6 py-20 text-center md:py-28">
        <p className="mb-6 text-xs tracking-[0.35em]">
          {t("eyebrow")}
        </p>
        <h2 className="text-5xl font-light md:text-7xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-8 max-w-2xl leading-8 opacity-75">
          {t("description")}
        </p>
      </section>

      {/* INFORMATION */}
      <section className="mx-auto max-w-5xl space-y-16 px-6 pb-28 md:px-16">
        <div className="border-t border-[#263B20]/20 pt-10">
          <p className="mb-4 text-xs tracking-[0.3em]">
            01 / {t("deliveryEyebrow")}
          </p>
          <h3 className="mb-5 text-3xl font-light">
            {t("deliveryTitle")}
          </h3>
          <p className="max-w-3xl leading-8 opacity-75">
            {t("deliveryDescription")}
          </p>
        </div>

        <div className="border-t border-[#263B20]/20 pt-10">
          <p className="mb-4 text-xs tracking-[0.3em]">
            02 / {t("processingEyebrow")}
          </p>
          <h3 className="mb-5 text-3xl font-light">
            {t("processingTitle")}
          </h3>
          <p className="max-w-3xl leading-8 opacity-75">
            {t("processingDescription")}
          </p>
        </div>

        <div className="border-t border-[#263B20]/20 pt-10">
          <p className="mb-4 text-xs tracking-[0.3em]">
            03 / {t("returnsEyebrow")}
          </p>
          <h3 className="mb-5 text-3xl font-light">
            {t("returnsTitle")}
          </h3>
          <p className="max-w-3xl leading-8 opacity-75">
            {t("returnsDescription")}
          </p>
        </div>

        <div className="border-t border-[#263B20]/20 pt-10">
          <p className="mb-4 text-xs tracking-[0.3em]">
            04 / {t("damagedEyebrow")}
          </p>
          <h3 className="mb-5 text-3xl font-light">
            {t("damagedTitle")}
          </h3>
          <p className="max-w-3xl leading-8 opacity-75">
            {t("damagedDescription")}
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#263B20] px-6 py-20 text-center text-[#F5F3EC] md:py-28">
        <h2 className="text-4xl font-light md:text-5xl">
          {t("helpTitle")}
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 opacity-75">
          {t("helpDescription")}
        </p>
        <a
          href="mailto:sage3dprint@gmail.com"
          className="mt-10 inline-block border border-[#F5F3EC] px-10 py-4 text-sm tracking-widest transition hover:bg-[#F5F3EC] hover:text-[#263B20]"
        >
          {t("contactButton")}
        </a>
      </section>

      <footer className="border-t border-[#263B20]/20 px-6 py-8 text-center text-xs tracking-widest">
        SAGE 3D PRINTING & DESIGN
      </footer>
    </main>
  );
}

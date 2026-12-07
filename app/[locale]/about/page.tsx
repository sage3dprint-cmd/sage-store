
"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Navigation from "../../components/Navigation";

export default function AboutPage() {
  const locale = useLocale();
  const t = useTranslations("About");

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">

     <Navigation />

      {/* HERO */}
      <section className="px-6 py-24 text-center md:px-16 md:py-36">
        <p className="mb-6 text-xs tracking-[0.35em]">
          {t("eyebrow")}
        </p>

        <h2 className="mx-auto max-w-4xl text-5xl font-light leading-tight md:text-7xl">
          {t("title")}
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 opacity-75 md:text-lg">
          {t("description")}
        </p>
      </section>

      {/* OUR APPROACH */}
      <section className="border-t border-[#263B20]/20 px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-24">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em]">
              {t("approachEyebrow")}
            </p>
            <h2 className="text-4xl font-light leading-tight md:text-5xl">
              {t("approachTitle")}
            </h2>
          </div>

          <p className="self-center text-base leading-8 opacity-75">
            {t("approachDescription")}
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#263B20] px-6 py-24 text-[#F5F3EC] md:px-16">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-xs tracking-[0.3em]">
            {t("valuesEyebrow")}
          </p>

          <h2 className="mb-16 text-4xl font-light md:text-5xl">
            {t("valuesTitle")}
          </h2>

          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h3 className="mb-4 text-xl">{t("valueOneTitle")}</h3>
              <p className="leading-7 opacity-75">{t("valueOneDescription")}</p>
            </div>

            <div>
              <h3 className="mb-4 text-xl">{t("valueTwoTitle")}</h3>
              <p className="leading-7 opacity-75">{t("valueTwoDescription")}</p>
            </div>

            <div>
              <h3 className="mb-4 text-xl">{t("valueThreeTitle")}</h3>
              <p className="leading-7 opacity-75">{t("valueThreeDescription")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center md:py-32">
        <h2 className="text-4xl font-light md:text-5xl">
          {t("ctaTitle")}
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 opacity-75">
          {t("ctaDescription")}
        </p>

        <Link
          href={`/${locale}/custom-3d-printing`}
          className="mt-10 inline-block border border-[#263B20] px-10 py-4 text-sm tracking-widest transition hover:bg-[#263B20] hover:text-white"
        >
          {t("ctaButton")}
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#263B20]/20 px-6 py-8 text-center text-xs tracking-widest md:px-16">
        SAGE 3D PRINTING & DESIGN
      </footer>

    </main>
  );
}

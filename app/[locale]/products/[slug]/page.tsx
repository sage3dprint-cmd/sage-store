
import ProductOptions from "../../../components/ProductOptions";
import Navigation from "../../../components/Navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
export const instant = false;

type Product = {
  name: string;
  category: string;
  price: string;
  symbol: string;
  description: string;
  material: string;
  production: string;
};

const products: Record<string, Product> = {
  "aura-lamp": {
    name: "Aura Table Lamp",
    category: "LIGHTING",
    price: "59.90 €",
    symbol: "◉",
    description:
      "A modern decorative lamp designed to bring warmth and character to your interior.",
    material: "PLA – to be confirmed",
    production: "3D Printed",
  },

  "watch-stand": {
    name: "Minimal Watch Stand",
    category: "ACCESSORIES",
    price: "24.90 €",
    symbol: "◇",
    description:
      "A minimalist watch stand designed to display and organize your favourite watch.",
    material: "PLA – to be confirmed",
    production: "3D Printed",
  },

  "sculptural-vase": {
    name: "Sculptural Vase",
    category: "HOME DECOR",
    price: "34.90 €",
    symbol: "△",
    description:
      "A sculptural decorative object with clean lines and a contemporary aesthetic.",
    material: "PLA – to be confirmed",
    production: "3D Printed",
  },

  "custom-part": {
    name: "Custom Design Part",
    category: "3D PRINTED PARTS",
    price: "Request a quote",
    symbol: "⬡",
    description:
      "Have a custom idea or a 3D model? We can help you create a product based on your requirements.",
    material: "Depending on project",
    production: "Custom 3D Printing",
  },
};

export default async function ProductPage({
  params,
}: {
 params: Promise<{ slug: string; locale: string }>;
}) {
 const { slug, locale } = await params;
  const product = products[slug];
  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">

      <Navigation />

     

      {/* PRODUCT DETAILS */}
      <section className="grid gap-12 px-6 py-12 md:grid-cols-2 md:px-16">

        {/* PRODUCT VISUAL */}
        <div className="flex aspect-square items-center justify-center bg-[#EAE7DE]">
          <span className="text-[150px]">
            {product.symbol}
          </span>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col justify-center">

          <p className="text-xs tracking-[0.3em] text-[#68735F]">
            {product.category}
          </p>

          <h1 className="mb-5 mt-5 text-4xl font-semibold md:text-5xl">
            {product.name}
          </h1>

          <p className="mb-6 text-2xl">
            {product.price}
          </p>

          <p className="mb-8 max-w-lg leading-8 text-[#68735F]">
            {product.description}
          </p>

          <div className="border-y border-[#D8D5C9] py-6">
            <div className="mb-4 flex justify-between">
              <span className="text-sm text-[#68735F]">
                Material
              </span>
              <span className="text-sm">
                {product.material}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-[#68735F]">
                Production
              </span>
              <span className="text-sm">
                {product.production}
              </span>
            </div>
          </div>

          
{slug === "custom-part" ? (
  <Link
    href={`/${locale}#contact`}
    className="mt-8 block bg-[#263B20] px-8 py-4 text-center text-white"
  >
    REQUEST A QUOTE
  </Link>
) : (
 <ProductOptions
  productId={slug}
  name={product.name}
  price={
    slug === "aura-lamp"
      ? 59.90
      : slug === "watch-stand"
      ? 24.90
      : 34.90
  }
  symbol={product.symbol}
/>
)}
          <Link
  href={`/${locale}#shop`}
  className="mt-5 text-center text-sm underline"
>
  Continue shopping
</Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#D8D5C9] px-6 py-10 md:px-16">
        <p className="text-2xl font-bold tracking-widest">SAGE</p>
        <p className="mt-2 text-xs tracking-widest">
          3D PRINTING & DESIGN
        </p>
        <p className="mt-6 text-xs text-[#68735F]">
          Slovenia · © 2026 SAGE
        </p>
      </footer>

    </main>
  );
}

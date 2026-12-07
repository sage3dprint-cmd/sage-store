

"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useCart } from "../../context/CartContext";
import Navigation from "../../components/Navigation";

export default function CartPage() {
  const locale = useLocale();
const t = useTranslations("Cart");
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">

     <Navigation />


      {/* CART */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">

        <p className="text-xs tracking-[0.35em] text-[#68735F]">
          {t("eyebrow")}
        </p>

        <div className="mb-12 mt-4 flex flex-col justify-between gap-4 border-b border-[#D8D5C9] pb-8 sm:flex-row sm:items-end">
          <h1 className="text-4xl font-light tracking-tight md:text-5xl">
            	{t("title")}
          </h1>

          {items.length > 0 && (
            <p className="text-sm text-[#68735F]">
              {items.reduce((sum, item) => sum + item.quantity, 0)} {t("items")}
            </p>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white px-6 py-24 text-center">

            <p className="text-6xl font-light">◇</p>

            <h2 className="mt-6 text-2xl font-light">
              {t("emptyTitle")}
            </h2>

            <p className="mt-3 text-sm text-[#68735F]">
             {t("emptyDescription")}
            </p>

            <Link
              href={`/${locale}#shop`}
              className="mt-9 inline-block bg-[#263B20] px-10 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#49663A]"
            >
              	{t("explore")}
            </Link>

          </div>
        ) : (

          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">

            {/* CART ITEMS */}
            <div>

              <div className="mb-5 hidden grid-cols-[1fr_100px_100px] border-b border-[#D8D5C9] pb-4 text-[10px] tracking-[0.2em] text-[#68735F] sm:grid">
                <span>{t("product")}</span>
                <span>{t("quantity")}</span>
                <span className="text-right">{t("total")}</span>
              </div>

              <div className="space-y-5">

                {items.map((item) => (

                  <div
                    key={`${item.id}-${item.color ?? "default"}`}
                    className="grid gap-5 border-b border-[#D8D5C9] bg-white p-5 sm:grid-cols-[1fr_100px_100px] sm:items-center sm:bg-transparent sm:px-0 sm:py-7"
                  >

                    {/* PRODUCT */}
                    <div className="flex items-center gap-5">

                      <div className="flex aspect-square w-24 shrink-0 items-center justify-center bg-[#EAE7DE] text-5xl sm:w-28">
                        {item.symbol}
                      </div>

                      <div>
                        <h2 className="text-lg font-medium">
                          {item.name}
                        </h2>
                        {item.color && (
  <p className="mt-1 text-xs text-[#68735F]">
    Colour: {item.color}
  </p>
)}

                        <p className="mt-2 text-sm text-[#68735F]">
                          {item.price.toFixed(2)} €
                        </p>

                        <button
                          onClick={() => removeFromCart(item.id, item.color)}
                          className="mt-4 text-[10px] tracking-widest text-[#8B594D] underline underline-offset-4 transition hover:opacity-60"
                        >
                          {t("remove")}
                        </button>
                      </div>

                    </div>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1, item.color)
                        }
                        disabled={item.quantity <= 1}
                        className="flex h-9 w-9 items-center justify-center border border-[#D8D5C9] transition hover:bg-[#263B20] hover:text-white disabled:opacity-30"
                      >
                        −
                      </button>

                      <span className="min-w-5 text-center text-sm">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1, item.color)
                        }
                        className="flex h-9 w-9 items-center justify-center border border-[#D8D5C9] transition hover:bg-[#263B20] hover:text-white"
                      >
                        +
                      </button>

                    </div>

                    {/* TOTAL */}
                    <div className="text-left text-sm font-medium sm:text-right">
                      {(item.price * item.quantity).toFixed(2)} €
                    </div>

                  </div>

                ))}

              </div>

              <button
                onClick={clearCart}
                className="mt-8 text-[10px] tracking-[0.2em] text-[#68735F] underline underline-offset-4 transition hover:text-[#8B594D]"
              >
                {t("clear")}
              </button>

            </div>

            {/* ORDER SUMMARY */}
            <aside className="h-fit border border-[#D8D5C9] bg-white p-7 md:p-9">

              <p className="text-[10px] tracking-[0.3em] text-[#68735F]">
                	{t("order")}
              </p>

              <h2 className="mt-3 text-2xl font-light">
                	{t("summary")}
              </h2>

              <div className="mt-9 flex justify-between border-b border-[#E5E2D9] pb-5 text-sm">
                <span className="text-[#68735F]">
                 {t("subtotal")}
                </span>

                <span className="font-medium">
                  {totalPrice.toFixed(2)} €
                </span>
              </div>

              <div className="flex justify-between border-b border-[#E5E2D9] py-5 text-sm">
                <span className="text-[#68735F]">
                  {t("shipping")}
                </span>

                <span className="text-right text-xs text-[#68735F]">
                  	{t("shippingInfo")}
                </span>
              </div>

              <div className="mt-7 flex justify-between text-lg font-medium">
                <span>Total</span>

                <span>
                  {totalPrice.toFixed(2)} €
                </span>
              </div>

              <p className="mt-5 text-xs leading-6 text-[#68735F]">
                	{t("shippingNote")}
              </p>

              <button
                disabled
                className="mt-9 w-full cursor-not-allowed bg-[#263B20] px-6 py-5 text-[10px] tracking-[0.2em] text-white opacity-50"
              >
               {t("checkout")}
              </button>

              <p className="mt-4 text-center text-[10px] leading-5 text-[#68735F]">
               {t("checkoutInfo")}
              </p>

              <div className="mt-8 border-t border-[#E5E2D9] pt-6 text-center">
                <p className="text-[9px] tracking-[0.2em] text-[#68735F]">
                  {t("precision")}
                </p>
                <p className="mt-2 text-sm tracking-widest">
                  SAGE 3D PRINTING & DESIGN
                </p>
              </div>

            </aside>

          </div>

        )}

      </section>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-[#D8D5C9] px-6 py-10 md:px-16">

        <h2 className="text-2xl font-semibold tracking-[0.18em]">
          SAGE
        </h2>

        <p className="mt-2 text-[9px] tracking-[0.3em]">
          3D PRINTING & DESIGN
        </p>

        <p className="mt-6 text-xs text-[#68735F]">
          Slovenia · © 2026 SAGE
        </p>

      </footer>

    </main>
  );
}

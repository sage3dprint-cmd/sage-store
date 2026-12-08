
"use client";

import { EUROPEAN_COUNTRIES } from "../../../lib/countries";
import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useCart } from "../../context/CartContext";
import Navigation from "../../components/Navigation";

export default function CheckoutPage() {
  const locale = useLocale();
  const t = useTranslations("Checkout");
  const { items, totalPrice, clearCart } = useCart();

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [emailError, setEmailError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (items.length === 0 || status === "sending") return;

    const formData = new FormData(event.currentTarget);

    const orderData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      postalCode: formData.get("postalCode"),
      country: formData.get("country"),
      notes: formData.get("notes"),
      paymentMethod: "cash_on_delivery",
      items: items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        color: item.color || "",
      })),
    };

    try {
      setStatus("sending");

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Order submission failed");
      }

      clearCart();
      setStatus("success");
    } catch (error) {
      console.error("Checkout error:", error);
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">
      <Navigation />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        <p className="text-xs tracking-[0.35em] text-[#68735F]">
          {t("eyebrow")}
        </p>

        <h1 className="mb-4 mt-4 text-4xl font-light md:text-5xl">
          {t("title")}
        </h1>

        <p className="mb-12 text-sm text-[#68735F]">
          {t("description")}
        </p>

        {status === "success" ? (
          <div className="bg-white px-6 py-20 text-center">
            <h2 className="text-3xl font-light">
              {t("successTitle")}
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#68735F]">
              {t("successMessage")}
            </p>

            <Link
              href={`/${locale}/shop`}
              className="mt-8 inline-block bg-[#263B20] px-8 py-4 text-xs tracking-widest text-white"
            >
              {t("continueShopping")}
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white px-6 py-20 text-center">
            <h2 className="text-2xl font-light">
              Your cart is empty
            </h2>

            <Link
              href={`/${locale}/shop`}
              className="mt-8 inline-block bg-[#263B20] px-8 py-4 text-xs tracking-widest text-white"
            >
              BACK TO SHOP
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
              <div className="space-y-10">
                <section className="bg-white p-7 md:p-10">
                  <h2 className="mb-8 text-2xl font-light">
                    {t("contactTitle")}
                  </h2>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="text-xs text-[#68735F]">
                      {t("name")} *
                      <input
                        name="name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder={t("namePlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>

                    <label className="text-xs text-[#68735F]">
                      {t("email")} *

                      <input
                        name="email"
                        type="email"
                        required
                        minLength={7}
                        maxLength={254}
                        autoComplete="email"
                        placeholder={t("emailPlaceholder")}
                        aria-invalid={emailError}
                        onInvalid={() => setEmailError(true)}
                        onInput={(e) => {
                          setEmailError(!e.currentTarget.validity.valid);
                        }}
                        className={`mt-2 w-full border bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20] ${
                          emailError
                            ? "border-red-500"
                            : "border-[#D8D5C9]"
                        }`}
                      />

                      {emailError && (
                        <p role="alert" className="mt-2 text-xs text-red-600">
                          Please enter a valid email address (example: name@email.com).
                        </p>
                      )}
                    </label>

                    <label className="text-xs text-[#68735F] sm:col-span-2">
                      {t("phone")} *
                      <input
                        name="phone"
                        type="tel"
                        required
                        maxLength={40}
                        autoComplete="tel"
                        placeholder={t("phonePlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>
                  </div>
                </section>

                <section className="bg-white p-7 md:p-10">
                  <h2 className="mb-8 text-2xl font-light">
                    {t("shippingTitle")}
                  </h2>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="text-xs text-[#68735F] sm:col-span-2">
                      {t("address")} *
                      <input
                        name="address"
                        type="text"
                        required
                        maxLength={200}
                        autoComplete="street-address"
                        placeholder={t("addressPlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>

                    <label className="text-xs text-[#68735F]">
                      {t("city")} *
                      <input
                        name="city"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="address-level2"
                        placeholder={t("cityPlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>

                    <label className="text-xs text-[#68735F]">
                      {t("postalCode")} *
                      <input
                        name="postalCode"
                        type="text"
                        required
                        maxLength={20}
                        autoComplete="postal-code"
                        placeholder={t("postalCodePlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>

                    <label className="text-xs text-[#68735F] sm:col-span-2">
                      {t("country")} *
                      <select
                        name="country"
                        required
                        autoComplete="country-name"
                        defaultValue="Slovenia"
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      >
                        <option value="" disabled>
                          {t("countryPlaceholder")}
                        </option>

                        {EUROPEAN_COUNTRIES.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="text-xs text-[#68735F] sm:col-span-2">
                      {t("notes")}
                      <textarea
                        name="notes"
                        rows={4}
                        maxLength={1000}
                        placeholder={t("notesPlaceholder")}
                        className="mt-2 w-full border border-[#D8D5C9] bg-[#F5F3EC] px-4 py-4 text-sm text-[#263B20] outline-none focus:border-[#263B20]"
                      />
                    </label>
                  </div>
                </section>

                <section className="bg-white p-7 md:p-10">
                  <h2 className="mb-6 text-2xl font-light">
                    {t("paymentTitle")}
                  </h2>

                  <div className="border border-[#263B20] bg-[#F5F3EC] p-5">
                    <p className="text-sm font-medium">
                      {t("cashOnDelivery")}
                    </p>
                    <p className="mt-2 text-xs text-[#68735F]">
                      {t("cashDescription")}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border border-[#D8D5C9] p-5 opacity-50">
                    <span className="text-sm">
                      {t("cardPayment")}
                    </span>
                    <span className="text-[10px] tracking-widest">
                      {t("cardComingSoon")}
                    </span>
                  </div>
                </section>
              </div>

              <aside className="h-fit border border-[#D8D5C9] bg-white p-7 md:p-9">
                <h2 className="text-2xl font-light">
                  {t("summary")}
                </h2>

                <div className="mt-8 space-y-5">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.color ?? "default"}`}
                      className="flex justify-between gap-4 border-b border-[#E5E2D9] pb-5"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {item.name}
                        </p>

                        {item.color && (
                          <p className="mt-1 text-xs text-[#68735F]">
                            {item.color}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-[#68735F]">
                          {item.quantity} × {item.price.toFixed(2)} €
                        </p>
                      </div>

                      <p className="text-sm">
                        {(item.price * item.quantity).toFixed(2)} €
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex justify-between text-sm">
                  <span className="text-[#68735F]">
                    {t("subtotal")}
                  </span>
                  <span>{totalPrice.toFixed(2)} €</span>
                </div>

                <div className="mt-5 flex justify-between text-sm">
                  <span className="text-[#68735F]">
                    {t("shipping")}
                  </span>
                  <span className="text-xs text-[#68735F]">
                    To be confirmed
                  </span>
                </div>

                <div className="mt-7 flex justify-between border-t border-[#D8D5C9] pt-6 text-lg font-medium">
                  <span>{t("total")}</span>
                  <span>{totalPrice.toFixed(2)} €</span>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-9 w-full bg-[#263B20] px-6 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#49663A] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "sending"
                    ? t("sending")
                    : t("placeOrder")}
                </button>

                {status === "error" && (
                  <p role="alert" className="mt-4 text-center text-sm text-red-700">
                    {t("errorMessage")}.
                  </p>
                )}

                <p className="mt-4 text-center text-xs leading-6 text-[#68735F]">
                  {t("orderInfo")}
                </p>

                <Link
                  href={`/${locale}/cart`}
                  className="mt-7 block text-center text-[10px] tracking-widest underline underline-offset-4"
                >
                  {t("backToCart")}
                </Link>
              </aside>
            </div>
          </form>
        )}
      </section>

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

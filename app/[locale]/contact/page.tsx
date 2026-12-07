
"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import Navigation from "../../components/Navigation";

export default function ContactPage() {
  const locale = useLocale();
  const t = useTranslations("Contact");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
const [status, setStatus] = useState("");

  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">
     <Navigation />

      <section className="px-6 py-20 text-center md:py-28">
        <p className="mb-6 text-xs tracking-[0.35em]">{t("eyebrow")}</p>
        <h2 className="text-5xl font-light md:text-7xl">{t("title")}</h2>
        <p className="mx-auto mt-8 max-w-xl leading-8 opacity-75">{t("description")}</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 pb-28 md:grid-cols-2 md:px-16">
        <div>
          <p className="mb-5 text-xs tracking-[0.3em]">{t("detailsEyebrow")}</p>
          <h3 className="mb-8 text-3xl font-light">{t("detailsTitle")}</h3>

          <div className="space-y-6">
            <div>
              <p className="text-xs tracking-widest opacity-60">{t("emailLabel")}</p>
              <a href="mailto:sage3dprint@gmail.com" className="mt-2 inline-block hover:underline">
                sage3dprint@gmail.com
              </a>
            </div>
            <div>
              <p className="text-xs tracking-widest opacity-60">{t("locationLabel")}</p>
              <p className="mt-2">Slovenia</p>
            </div>
          </div>
        </div>

        <form
          className="space-y-6"
         onSubmit={async (e) => {
  e.preventDefault();
  setSending(true);
  setStatus("");

  try {
    const response = await fetch("/api/contact-message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    setStatus("Message sent successfully!");
    setName("");
    setEmail("");
    setMessage("");
  } catch {
    setStatus("Could not send your message. Please try again.");
  } finally {
    setSending(false);
  }
}}
        >
          <h3 className="mb-8 text-3xl font-light">{t("formTitle")}</h3>

          <div>
            <label className="mb-2 block text-sm">{t("name")}</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("namePlaceholder")}
              className="w-full border border-[#263B20]/30 bg-transparent px-4 py-4 outline-none focus:border-[#263B20]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">{t("email")}</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("emailPlaceholder")}
              className="w-full border border-[#263B20]/30 bg-transparent px-4 py-4 outline-none focus:border-[#263B20]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">{t("message")}</label>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t("messagePlaceholder")}
              className="w-full resize-none border border-[#263B20]/30 bg-transparent px-4 py-4 outline-none focus:border-[#263B20]"
            />
          </div>

          <button
  type="submit"
  disabled={sending}
  className="w-full border border-[#263B20] px-8 py-4 text-sm tracking-widest transition hover:bg-[#263B20] hover:text-white disabled:opacity-50"
>
  {sending ? "SENDING..." : t("send")}
</button>

{status && (
  <p className="mt-4 text-sm" role="status">
    {status}
  </p>
)}
        </form>
      </section>

      <footer className="border-t border-[#263B20]/20 px-6 py-8 text-center text-xs tracking-widest">
        SAGE 3D PRINTING & DESIGN
      </footer>
    </main>
  );
}

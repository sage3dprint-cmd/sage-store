"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Navigation from "../../components/Navigation";

export default function Custom3DPrintingPage() {
const locale = useLocale();
const t = useTranslations("Custom");


const [sending, setSending] = useState(false);
const [message, setMessage] = useState("");
const [fileName, setFileName] = useState("");
const [fileError, setFileError] = useState("");
  return (
    <main className="min-h-screen bg-[#F5F3EC] text-[#263B20]">

     
<Navigation />


      <section className="mx-auto max-w-5xl px-6 py-24">

        <p className="mb-5 text-sm tracking-[0.3em] text-[#718064]">
          SAGE 3D PRINTING & DESIGN
        </p>

        <h1 className="max-w-3xl text-5xl font-light leading-tight md:text-7xl">
  {t("title")}
  <span className="block font-medium">
    {t("subtitle")}
  </span>
</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#64705D]">
         {t("description")}
        </p>

        <div className="mt-12">
          <a
            href="#quote"
            className="inline-block bg-[#263B20] px-9 py-4 text-sm tracking-widest text-white transition hover:bg-[#49663A]"
          >
            {t("request")}
          </a>
        </div>

      </section>

      <section
        id="quote"
        className="border-t border-[#263B20]/15 px-6 py-20"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-light md:text-4xl">
          {t("formTitle")}
          </h2>

          

<form
  onSubmit={async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setSending(true);
    setMessage("");

    try {
      const response = await fetch("/api/custom-quote", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error || t("error"));
      } else {
        setMessage(t("success"));
        form.reset();
        setFileName("");
        setFileError("");
      }
    } catch {
      setMessage(t("sendError"));
    } finally {
      setSending(false);
    }
  }}
  className="mt-10 grid gap-6 md:grid-cols-2"
>
  <div>
    <label className="mb-2 block text-sm">{t("name")}</label>
    <input
      name="name"
      type="text"
      required
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
      placeholder={t("namePlaceholder")}
    />
  </div>

  <div>
    <label className="mb-2 block text-sm">{t("email")}</label>
    <input
      name="email"
      type="email"
      required
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
      placeholder={t("emailPlaceholder")}
    />
  </div>

  <div className="md:col-span-2">
    <label className="mb-2 block text-sm">{t("project")}</label>
    <textarea
      name="description"
      required
      rows={5}
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
      placeholder={t("projectPlaceholder")}
    />
  </div>

  <div className="md:col-span-2">
    <label className="mb-2 block text-sm">{t("file")}</label>
    <input
      name="file"
      type="file"
      accept=".stl,.3mf"
      onChange={(event) => {
        const file = event.target.files?.[0];

        if (!file) {
          setFileName("");
          setFileError("");
          return;
        }

        const extension = file.name.split(".").pop()?.toLowerCase();

        if (!["stl", "3mf"].includes(extension || "")) {
          setFileName("");
          setFileError(t("fileError"));
          event.target.value = "";
          return;
        }

        if (file.size > 15 * 1024 * 1024) {
          setFileName("");
          setFileError(t("fileSizeError"));
          event.target.value = "";
          return;
        }

        setFileName(file.name);
        setFileError("");
      }}
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    />

    {fileName && <p className="mt-2 text-sm">{fileName}</p>}
    {fileError && <p className="mt-2 text-sm text-red-600">{fileError}</p>}
  </div>

  <div>
    <label className="mb-2 block text-sm">{t("material")}</label>
    <select
      name="material"
      required
      onChange={(event) => {
        const customInput = document.getElementById("custom-material") as HTMLInputElement | null;
        if (customInput) {
          customInput.classList.toggle("hidden", event.target.value !== "Other");
          customInput.required = event.target.value === "Other";
        }
      }}
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    >
      <option value="">{t("selectMaterial")}</option>
      <option value="PLA">PLA</option>
      <option value="PETG">PETG</option>
      <option value="ABS">ABS</option>
      <option value="TPU">TPU</option>
      <option value="Other">{t("otherMaterial")}</option>
    </select>

    <input
      id="custom-material"
      name="customMaterial"
      type="text"
      placeholder={t("materialPlaceholder")}
      className="hidden mt-3 w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm">{t("color")}</label>
    <select
      name="color"
      required
      onChange={(event) => {
        const customInput = document.getElementById("custom-color") as HTMLInputElement | null;
        if (customInput) {
          customInput.classList.toggle("hidden", event.target.value !== "Other");
          customInput.required = event.target.value === "Other";
        }
      }}
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    >
      <option value="">{t("selectColor")}</option>
      <option value="Black">Black</option>
      <option value="White">White</option>
      <option value="Grey">Grey</option>
      <option value="Green">Green</option>
      <option value="Other">{t("otherColor")}</option>
    </select>

    <input
      id="custom-color"
      name="customColor"
      type="text"
      placeholder={t("colorPlaceholder")}
      className="hidden mt-3 w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm">{t("quantity")}</label>
    <input
      name="quantity"
      type="number"
      min="1"
      max="10000"
      required
      defaultValue="1"
      className="w-full border border-[#263B20]/25 bg-transparent px-4 py-4"
    />
  </div>

  <div className="md:col-span-2">
    <button
      type="submit"
      disabled={sending}
      className="w-full bg-[#263B20] px-8 py-4 text-white transition hover:bg-[#49663A] disabled:opacity-50"
    >
     {sending ? t("sending") : t("request")}
    </button>

    {message && (
      <p className="mt-4 text-sm">{message}</p>
    )}
  </div>


</form>

        </div>
      </section>

      <footer className="border-t border-[#263B20]/15 px-8 py-8 text-center text-xs tracking-widest text-[#64705D]">
        © 2026 SAGE 3D PRINTING & DESIGN
      </footer>

    </main>
  );
}

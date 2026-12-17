"use client";

import { useState } from "react";
import { business, products } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

// There is no backend: submitting opens WhatsApp with the enquiry pre-filled,
// so it lands straight on the shop's phone.
export function EnquiryForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [form, setForm] = useState({
    product: defaultProduct,
    quantity: "",
    name: "",
    phone: "",
    details: "",
  });

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `Hello ${business.name}, I have an enquiry.`,
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      form.product && `Product: ${form.product}`,
      form.quantity && `Quantity: ${form.quantity}`,
      form.details && `Details: ${form.details}`,
    ].filter(Boolean);
    const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="field sm:col-span-2">
        <span>Product you are looking for</span>
        <select value={form.product} onChange={set("product")}>
          <option value="">Select a product</option>
          {products.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
          <option value="Other">Other / not sure</option>
        </select>
      </label>
      <label className="field">
        <span>Your name *</span>
        <input required value={form.name} onChange={set("name")} autoComplete="name" />
      </label>
      <label className="field">
        <span>Mobile number *</span>
        <input
          required
          type="tel"
          inputMode="tel"
          pattern="[0-9+\s\-]{10,15}"
          value={form.phone}
          onChange={set("phone")}
          autoComplete="tel"
        />
      </label>
      <label className="field sm:col-span-2">
        <span>Quantity</span>
        <input value={form.quantity} onChange={set("quantity")} placeholder="e.g. 2 pieces" />
      </label>
      <label className="field sm:col-span-2">
        <span>Requirement details</span>
        <textarea
          rows={4}
          value={form.details}
          onChange={set("details")}
          placeholder="Vehicle model, capacity, delivery location…"
        />
      </label>
      <button type="submit" className="btn-primary justify-center py-3.5 text-base sm:col-span-2">
        <WhatsAppIcon className="size-5" />
        Send enquiry on WhatsApp
      </button>
      <p className="text-xs text-ink/50 sm:col-span-2">
        Prefer email? Write to{" "}
        <a className="font-medium text-brand-700 underline" href={`mailto:${business.email}`}>
          {business.email}
        </a>
      </p>
    </form>
  );
}

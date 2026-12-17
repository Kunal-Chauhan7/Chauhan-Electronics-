import type { Metadata } from "next";
import Link from "next/link";
import { Circuit } from "@/components/Circuit";
import { ArrowIcon, PhoneIcon } from "@/components/icons";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  const phone = business.phones[0];
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <Circuit />
      <div className="blob absolute -top-32 right-0 size-96 rounded-full bg-brand/30 blur-3xl" aria-hidden />
      <div className="container-x relative flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="hero-in text-shimmer font-display text-8xl font-extrabold">404</p>
        <h1 className="hero-in mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          This page has run out of charge.
        </h1>
        <p className="hero-in mt-4 max-w-xl text-lg text-white/70">
          The page you are looking for doesn&apos;t exist or has moved. Try our products, or give us a call.
        </p>
        <div className="hero-in mt-9 flex flex-wrap gap-3">
          <Link href="/products" className="btn-primary px-6 py-3 text-base">
            Browse products <ArrowIcon />
          </Link>
          <a href={`tel:${phone.tel}`} className="btn-ghost px-6 py-3 text-base">
            <PhoneIcon className="size-4" /> {phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

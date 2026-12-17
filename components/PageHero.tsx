import Link from "next/link";
import { delay } from "@/lib/motion";
import { Circuit } from "./Circuit";

export function PageHero({
  title,
  intro,
  crumbs = [],
}: {
  title: string;
  intro?: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <Circuit />
      <div className="blob absolute -top-32 right-0 size-96 rounded-full bg-brand/30 blur-3xl" aria-hidden />
      <div
        className="blob blob-slow absolute -bottom-40 left-10 size-80 rounded-full bg-amber-500/15 blur-3xl"
        aria-hidden
      />
      <div className="container-x relative py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="hero-in flex flex-wrap items-center gap-2 text-sm text-white/50">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-2">
              <span>/</span>
              <Link href={c.href} className="hover:text-white">
                {c.label}
              </Link>
            </span>
          ))}
          <span>/</span>
          <span className="text-brand">{title}</span>
        </nav>
        <h1 className="hero-in mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl" style={delay(120)}>
          {title}
        </h1>
        {intro && (
          <p className="hero-in mt-5 max-w-2xl text-lg text-white/70" style={delay(240)}>
            {intro}
          </p>
        )}
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent"
        aria-hidden
      />
    </section>
  );
}

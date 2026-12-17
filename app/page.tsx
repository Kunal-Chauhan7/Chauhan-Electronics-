import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Circuit } from "@/components/Circuit";
import { CountUp } from "@/components/Effects";
import { ProductCard } from "@/components/ProductCard";
import {
  ArrowIcon,
  BatteryIcon,
  BoltIcon,
  CheckIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
  SunIcon,
  UsersIcon,
  WarehouseIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { delay } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, homeDescription, homeTitle, pageMetadata } from "@/lib/seo";
import { about, business, categories, faqs, products, testimonials, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  ...pageMetadata({ description: homeDescription, path: "/" }),
};

const categoryIcon = { batteries: BatteryIcon, power: BoltIcon, solar: SunIcon };
const pillarIcon = [WarehouseIcon, ShieldIcon, UsersIcon];

const featuredSlugs = [
  "two-wheeler-battery",
  "four-wheeler-battery",
  "inverter-battery",
  "microtek-inverter",
  "online-ups",
  "servo-voltage-stabilizer",
  "solar-panel",
  "solar-water-heater",
];

const marqueeItems = [
  "Exide",
  "Tata Green",
  "Microtek",
  "Inverter Batteries",
  "Online UPS",
  "Solar Panels",
  "Servo Stabilizers",
  "Car & Bike Batteries",
  "Solar Water Heaters",
];

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <div className="flex text-brand">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} className={className} />
      ))}
    </div>
  );
}

export default function Home() {
  const phone = business.phones[0];
  const featured = featuredSlugs.map((s) => products.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const headline = ["Reliable", "power", "for", "every"];
  const rowA = testimonials.slice(0, 4);
  const rowB = testimonials.slice(4);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <Circuit />
        <div className="blob absolute -top-40 -right-32 size-[38rem] rounded-full bg-brand/30 blur-3xl" aria-hidden />
        <div
          className="blob blob-slow absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-amber-500/15 blur-3xl"
          aria-hidden
        />

        <div className="container-x relative grid items-center gap-16 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-32">
          <div>
            <span className="hero-in eyebrow rounded-full border border-brand/30 bg-brand/10 px-4 py-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              Since {business.established} · Loharu, Bhiwani
            </span>

            <h1 className="mt-7 font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              {headline.map((w, i) => (
                <span key={w} className="hero-in word mr-[0.25em]" style={delay(100 + i * 90)}>
                  {w}
                </span>
              ))}
              <span className="hero-in word text-shimmer mr-[0.25em]" style={delay(480)}>
                vehicle,
              </span>
              <span className="hero-in word text-shimmer mr-[0.25em]" style={delay(570)}>
                home
              </span>
              <span className="hero-in word mr-[0.25em]" style={delay(660)}>
                &amp;
              </span>
              <span className="hero-in word" style={delay(750)}>
                business.
              </span>
            </h1>

            <p className="hero-in mt-7 max-w-xl text-lg leading-relaxed text-white/70" style={delay(850)}>
              Authorized distributor of Exide and Tata Green batteries. Inverters, online UPS, servo stabilizers, solar
              panels and solar water heaters, all from one trusted shop in Haryana.
            </p>

            <div className="hero-in mt-10 flex flex-wrap gap-3" style={delay(950)}>
              <Link href="/products" className="btn-primary px-7 py-3.5 text-base">
                Explore products <ArrowIcon />
              </Link>
              <a href={`tel:${phone.tel}`} className="btn-ghost px-7 py-3.5 text-base backdrop-blur">
                <PhoneIcon className="size-4" /> {phone.display}
              </a>
            </div>

            <dl
              className="hero-in mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
              style={delay(1050)}
            >
              <div>
                <dt className="text-xs tracking-wider text-white/50 uppercase">Established</dt>
                <dd className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                  <CountUp value={business.established} from={1950} />
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-white/50 uppercase">Products</dt>
                <dd className="mt-1 font-display text-3xl font-bold sm:text-4xl">
                  <CountUp value={products.length} suffix="+" />
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-white/50 uppercase">Rating</dt>
                <dd className="mt-1 flex items-center gap-1 font-display text-3xl font-bold sm:text-4xl">
                  <CountUp value={business.rating.score} decimals={1} />
                  <StarIcon className="size-6 text-brand" />
                </dd>
              </div>
            </dl>
          </div>

          {/* Visual */}
          <div className="hero-in relative mx-auto w-full max-w-md lg:max-w-none" style={delay(400)}>
            <div className="glow-border rounded-[2.2rem]">
              <div className="overflow-hidden rounded-[2rem] bg-ink-2">
                <Image
                  src="/images/site/storefront.jpg"
                  alt="Chauhan Electronics storefront on Loharu Road"
                  width={500}
                  height={500}
                  priority
                  className="aspect-square w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating chips */}
            <div
              className="float absolute -bottom-7 -left-4 flex items-center gap-3 rounded-2xl bg-white/95 p-4 text-ink shadow-2xl backdrop-blur sm:-left-10"
              style={delay(0)}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-white">
                <ShieldIcon className="size-6" />
              </span>
              <div>
                <p className="text-sm font-bold">Authorized Distributor</p>
                <p className="text-xs text-ink/60">Exide · Tata Green</p>
              </div>
            </div>

            <div
              className="float absolute -top-6 -right-3 rounded-2xl border border-white/10 bg-ink/80 p-4 shadow-2xl backdrop-blur-md sm:-right-8"
              style={delay(1200)}
            >
              <p className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Always charged</p>
              <div className="mt-2 flex items-center gap-1">
                <div className="h-6 w-24 rounded-md border-2 border-white/70 p-0.5">
                  <div className="charge-fill h-full rounded-sm" />
                </div>
                <div className="h-2.5 w-1 rounded-r-sm bg-white/70" />
                <BoltIcon className="ml-1 size-5 text-brand" />
              </div>
            </div>

            <div
              className="float absolute top-1/2 -right-4 hidden items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-ink shadow-2xl sm:flex lg:-right-10"
              style={delay(2400)}
            >
              <Stars className="size-3.5" />
              <span className="text-sm font-bold">{business.rating.score}</span>
              <span className="text-xs text-ink/50">({business.rating.count} reviews)</span>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent"
          aria-hidden
        />
      </section>

      {/* ================= MARQUEE BAND ================= */}
      <section className="relative overflow-hidden py-10" aria-label="Brands and products">
        <div className="-mx-4 -rotate-2 bg-brand py-4 shadow-xl shadow-brand/20">
          <div className="marquee" style={{ "--speed": "38s" } as React.CSSProperties}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {marqueeItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-8 px-4 font-display text-xl font-bold whitespace-nowrap text-white sm:text-2xl"
                  >
                    {item}
                    <BoltIcon className="size-5 text-ink" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="max-w-2xl" data-reveal>
            <span className="eyebrow">What we offer</span>
            <h2 className="section-title mt-3">
              Everything you need to <span className="text-shimmer">stay powered</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {categories.map((c, i) => {
              const Icon = categoryIcon[c.id];
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <div key={c.id} data-reveal style={delay(i * 120)}>
                  <Link
                    href={`/products#${c.id}`}
                    className="group spotlight hover-border relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-mist p-8 transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-2xl hover:shadow-brand/15"
                  >
                    <span className="absolute -top-4 right-4 font-display text-[7rem] leading-none font-extrabold text-ink/[.04] transition duration-500 group-hover:text-brand/10">
                      0{i + 1}
                    </span>
                    <span className="wiggle flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-amber-500 text-white shadow-lg shadow-brand/30">
                      <Icon className="size-7" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold">{c.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{c.blurb}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
                      {count} products <ArrowIcon className="size-4 transition group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="relative bg-mist py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Popular products</span>
              <h2 className="section-title mt-3">Our best sellers</h2>
            </div>
            <Link href="/products" className="btn-outline bg-white">
              View all products <ArrowIcon />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="overflow-hidden py-20 lg:py-28">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div className="relative" data-reveal="left">
            <div
              className="absolute -inset-4 -rotate-3 rounded-[2rem] bg-gradient-to-br from-brand/20 to-amber-300/20"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/site/banner-automotive.jpg"
                alt="Exide automotive batteries"
                width={654}
                height={392}
                className="parallax w-full"
              />
            </div>
            <div className="float absolute -top-8 -right-3 rounded-3xl bg-ink p-6 text-white shadow-2xl sm:-right-8">
              <p className="font-display text-4xl font-extrabold text-brand">{business.established}</p>
              <p className="mt-1 text-sm text-white/70">Serving Haryana since</p>
            </div>
          </div>
          <div>
            <div data-reveal>
              <span className="eyebrow">About us</span>
              <h2 className="section-title mt-3">A family business built on trust</h2>
              <p className="mt-5 leading-relaxed text-ink/70">{about.history}</p>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Partners", business.partners.join(" & ")],
                ["Nature of business", business.natureOfBusiness],
                ["Market covered", business.marketCovered],
                ["Customer rating", `${business.rating.score} / 5 from ${business.rating.count} reviews`],
              ].map(([k, v], i) => (
                <li key={k} data-reveal style={delay(i * 90)} className="rounded-2xl border border-black/5 bg-mist p-4">
                  <p className="text-xs font-semibold tracking-wider text-ink/45 uppercase">{k}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{v}</p>
                </li>
              ))}
            </ul>
            <div data-reveal>
              <Link href="/about" className="btn-primary mt-8">
                More about us <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="blob absolute top-1/3 -left-40 size-[28rem] rounded-full bg-brand/20 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="eyebrow">Why choose us</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Quality you can <span className="text-shimmer">count on</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {about.pillars.map((p, i) => {
              const Icon = pillarIcon[i];
              return (
                <div key={p.title} data-reveal style={delay(i * 140)}>
                  <div className="group spotlight spotlight-dark h-full rounded-3xl border border-white/10 bg-white/[.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-brand/40">
                    <div className="flex items-center justify-between">
                      <span className="wiggle flex size-14 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                        <Icon className="size-7" />
                      </span>
                      <span className="font-display text-5xl font-extrabold text-white/10 transition group-hover:text-brand/40">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="overflow-hidden py-20 lg:py-28">
        <div className="container-x flex flex-wrap items-end justify-between gap-8" data-reveal>
          <div className="max-w-xl">
            <span className="eyebrow">Testimonials</span>
            <h2 className="section-title mt-3">What our customers say</h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-black/5 bg-mist px-6 py-4">
            <p className="font-display text-5xl font-extrabold">{business.rating.score}</p>
            <div>
              <Stars />
              <p className="mt-1 text-xs text-ink/60">Based on {business.rating.count} reviews</p>
            </div>
          </div>
        </div>

        <div className="marquee-wrap fade-edges mt-14 space-y-6" data-reveal>
          {[rowA, rowB].map((row, r) => (
            <div
              key={r}
              className={`marquee ${r ? "marquee-reverse" : ""}`}
              style={{ "--speed": r ? "60s" : "52s" } as React.CSSProperties}
            >
              {[0, 1, 2, 3].map((copy) =>
                row.map((t) => (
                  <figure
                    key={`${copy}-${t.name}`}
                    aria-hidden={copy > 0}
                    className="mx-3 flex w-[340px] shrink-0 flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-sm transition hover:shadow-xl hover:shadow-brand/10 sm:w-[400px]"
                  >
                    <Stars />
                    <blockquote className="mt-4 flex-1 leading-relaxed text-ink/75">“{t.text}”</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-brand to-amber-500 font-bold text-white">
                        {t.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold">{t.name}</span>
                        <span className="block text-xs text-ink/50">{t.product}</span>
                      </span>
                    </figcaption>
                  </figure>
                )),
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-mist py-20 lg:py-24">
        <JsonLd data={faqSchema()} />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title mt-3">Frequently asked questions</h2>
            <p className="mt-4 text-ink/60">
              Can&apos;t find your answer? Call us on{" "}
              <a href={`tel:${phone.tel}`} className="font-semibold text-brand-700 underline">
                {phone.display}
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} data-reveal style={delay(i * 60)}>
                <details className="faq group rounded-2xl border border-black/5 bg-white shadow-sm transition open:shadow-lg open:shadow-brand/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand transition duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-ink/65">{f.a}</p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-mist pb-24">
        <div className="container-x">
          <div
            data-reveal="zoom"
            className="bg-pan relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-[#ff8a3d] to-brand-700 px-8 py-16 text-white shadow-2xl shadow-brand/30 sm:px-16"
          >
            <div className="blob absolute -top-24 -right-24 size-80 rounded-full bg-white/15 blur-2xl" aria-hidden />
            <div
              className="blob blob-slow absolute -bottom-28 left-1/4 size-80 rounded-full bg-black/15 blur-2xl"
              aria-hidden
            />
            <BoltIcon className="float absolute top-10 right-[38%] hidden size-10 text-white/25 lg:block" />
            <BatteryIcon className="float absolute right-[30%] bottom-10 hidden size-12 text-white/20 lg:block" />
            <SunIcon className="float absolute top-1/2 right-10 hidden size-10 text-white/25 xl:block" />

            <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                  Need a battery or inverter today?
                </h2>
                <p className="mt-4 text-lg text-white/85">
                  Call or WhatsApp us for the best price, stock availability and expert advice.
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                  {["Genuine products", "Competitive prices", "On-time delivery"].map((x) => (
                    <li key={x} className="flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center rounded-full bg-white/25">
                        <CheckIcon className="size-3" />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`tel:${phone.tel}`}
                  className="pulse-ring inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold [--ring:#fff] transition hover:-translate-y-0.5"
                >
                  <PhoneIcon className="size-5 text-white" />
                  <span className="text-white">Call now</span>
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <WhatsAppIcon className="size-5 text-[#25d366]" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

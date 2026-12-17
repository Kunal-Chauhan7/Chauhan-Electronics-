import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowIcon, ShieldIcon, UsersIcon, WarehouseIcon } from "@/components/icons";
import { about, business } from "@/lib/site";
import { delay } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Serving Loharu Since 1990",
  description: `Chauhan Electronics was founded in ${business.established} in Loharu, Bhiwani (Haryana) by ${business.partners.join(" and ")}. Authorized Exide & Tata Green battery distributor.`,
  path: "/about",
});

const icons = [WarehouseIcon, ShieldIcon, UsersIcon];

const facts = [
  ["Year of establishment", String(business.established)],
  ["Partners", business.partners.join(" & ")],
  ["Nature of business", business.natureOfBusiness],
  ["Market covered", business.marketCovered],
  ["Authorized distributor", "Exide · Tata Green"],
  ["GSTIN", business.gst],
];

const gallery = [
  { src: "/images/site/banner-sla.jpg", alt: "Exide Powersafe sealed lead acid battery" },
  { src: "/images/site/banner-tester.jpg", alt: "Battery tester" },
  { src: "/images/site/banner-microtek.jpg", alt: "Microtek inverters" },
  { src: "/images/site/banner-solar.jpg", alt: "Solar panels" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero title="About Us" intro={business.tagline} />

      <section className="py-16 lg:py-24">
        <div className="container-x grid items-start gap-14 lg:grid-cols-2">
          <div className="relative" data-reveal="left">
            <div
              className="absolute -inset-4 rotate-2 rounded-[2rem] bg-gradient-to-br from-brand/20 to-amber-300/20"
              aria-hidden
            />
            <Image
              src="/images/site/storefront.jpg"
              alt="Chauhan Electronics shop on Loharu Road"
              width={500}
              height={500}
              className="relative w-full rounded-3xl object-cover shadow-2xl"
            />
            <div className="float absolute -bottom-6 left-6 rounded-2xl bg-brand px-6 py-4 text-white shadow-xl shadow-brand/30">
              <p className="font-display text-3xl font-extrabold">Since {business.established}</p>
            </div>
          </div>
          <div data-reveal="right">
            <span className="eyebrow">Who we are</span>
            <h2 className="section-title mt-3">{business.name}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-ink/70">{about.history}</p>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-mist p-4 transition hover:-translate-y-1 hover:bg-brand-50">
                  <dt className="text-xs font-semibold tracking-wider text-ink/45 uppercase">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="eyebrow">What sets us apart</span>
            <h2 className="section-title mt-3">Built on quality, service and people</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {about.pillars.map((p, i) => {
              const Icon = icons[i];
              return (
                <div key={p.title} data-reveal style={delay(i * 140)}>
                  <div className="group spotlight hover-border h-full rounded-3xl bg-white p-8 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/15">
                    <span className="wiggle flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-amber-500 text-white shadow-lg shadow-brand/30">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">{p.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-x">
          <h2 className="section-title" data-reveal>
            From our store
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {gallery.map((g, i) => (
              <div key={g.src} data-reveal="zoom" style={delay((i % 2) * 120)}>
                <div className="shine overflow-hidden rounded-3xl shadow-sm">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={654}
                    height={392}
                    className="w-full transition duration-700 hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/products" className="btn-primary px-6 py-3 text-base">
              Browse all products <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

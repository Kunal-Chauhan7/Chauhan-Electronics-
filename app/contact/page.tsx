import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageHero";
import { MailIcon, PhoneIcon, PinIcon, UsersIcon, WhatsAppIcon } from "@/components/icons";
import { business, fullAddress, whatsappLink } from "@/lib/site";
import { delay } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Address, Phone & WhatsApp",
  description: `Visit Chauhan Electronics near Railway Crossing, Loharu Road, Loharu, Bhiwani, Haryana 127021. Call ${business.phones[0].display} or WhatsApp for the best price.`,
  path: "/contact",
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(`Chauhan Electronics, ${fullAddress}`);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <PageHero
        title="Contact Us"
        intro="Visit our store, give us a call or send an enquiry. We usually reply within a few hours."
      />

      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            <ContactCard i={0} icon={<UsersIcon className="size-6" />} title="Contact person">
              {business.partners.join(" & ")}
            </ContactCard>
            <ContactCard i={1} icon={<PinIcon className="size-6" />} title="Address">
              {fullAddress}
            </ContactCard>
            <ContactCard i={2} icon={<PhoneIcon className="size-6" />} title="Phone">
              <span className="flex flex-col gap-1">
                {business.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-brand-700">
                    {p.display} <span className="text-xs text-ink/45">({p.label})</span>
                  </a>
                ))}
              </span>
            </ContactCard>
            <ContactCard i={3} icon={<MailIcon className="size-6" />} title="Email">
              <a href={`mailto:${business.email}`} className="hover:text-brand-700">
                {business.email}
              </a>
            </ContactCard>
            <div data-reveal style={delay(400)}>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-3xl bg-[#25d366] hover:-translate-y-1 px-6 py-5 font-semibold text-white shadow-lg shadow-[#25d366]/25 transition hover:brightness-95"
              >
                <WhatsAppIcon className="size-6" /> Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <div
            id="enquiry"
            data-reveal="right"
            className="rounded-3xl border border-black/5 bg-white p-6 shadow-xl shadow-black/5 sm:p-10"
          >
            <span className="eyebrow">Send an enquiry</span>
            <h2 className="section-title mt-3">Get the best price</h2>
            <p className="mt-3 mb-8 text-ink/60">Fill in your requirement and we will send you a quotation.</p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          <div
            data-reveal="zoom"
            className="overflow-hidden rounded-3xl border border-black/5 shadow-xl shadow-black/5"
          >
            <iframe
              title="Map to Chauhan Electronics"
              src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-6 text-center text-sm text-ink/50">
            Also find us on{" "}
            {business.listings.map((l, i) => (
              <span key={l.url}>
                {i > 0 && " and "}
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-brand-700 underline"
                >
                  {l.name}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  i,
  icon,
  title,
  children,
}: {
  i: number;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div data-reveal="left" style={delay(i * 100)}>
      <div className="group hover-border flex gap-5 rounded-3xl bg-mist p-6 transition duration-300 hover:bg-white hover:shadow-xl hover:shadow-brand/10">
        <span className="wiggle flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-brand shadow-sm transition group-hover:bg-brand group-hover:text-white">
          {icon}
        </span>
        <div>
          <p className="text-xs font-semibold tracking-wider text-ink/45 uppercase">{title}</p>
          <div className="mt-1 font-medium text-ink">{children}</div>
        </div>
      </div>
    </div>
  );
}

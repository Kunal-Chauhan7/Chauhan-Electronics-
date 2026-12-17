import Link from "next/link";
import { business, fullAddress, nav, products } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-display text-2xl font-bold text-white">
            Chauhan <span className="text-brand">Electronics</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            Trusted supplier of automotive and inverter batteries, inverters, UPS, stabilizers and solar products in
            Bhiwani, Haryana since {business.established}.
          </p>
          <p className="mt-4 text-xs text-white/45">GSTIN: {business.gst}</p>
        </div>

        <div>
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-brand">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact#enquiry" className="hover:text-brand">
                Send Enquiry
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Products</h3>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {products.slice(0, 8).map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-brand">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Get in Touch</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <PinIcon className="mt-0.5 size-5 shrink-0 text-brand" />
              <span>{fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-0.5 size-5 shrink-0 text-brand" />
              <span className="flex flex-col gap-1">
                {business.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-brand">
                    {p.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <MailIcon className="mt-0.5 size-5 shrink-0 text-brand" />
              <a href={`mailto:${business.email}`} className="hover:text-brand">
                {business.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>© {business.name}. All rights reserved.</p>
          <p>Partners: {business.partners.join(" & ")}</p>
        </div>
      </div>
    </footer>
  );
}

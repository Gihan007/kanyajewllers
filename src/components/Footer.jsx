import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { store } from "../config";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const year = new Date().getFullYear();
const whatsappDigits = store.whatsappNumber.replace(/\D/g, "");
const joinListUrl = whatsappDigits
  ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent("Hi KANYÃ, please add me to your new arrivals list.")}`
  : "";

const columns = [
  {
    title: "Shop",
    links: [
      { to: "/shop", label: "All Jewellery" },
      { to: "/shop?category=Necklaces", label: "Necklaces" },
      { to: "/shop?category=Earrings", label: "Earrings" },
      { to: "/shop?category=Rings", label: "Rings" },
      { to: "/shop?category=Bracelets", label: "Bracelets" },
      { to: "/shop?category=Anklets", label: "Anklets" },
    ],
  },
  {
    title: "About",
    links: [
      { to: "/about", label: "Our Story" },
      { to: "/build-your-story", label: "Build Your Story" },
      { to: "/care-guide", label: "Care Guide" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { to: "/shipping-returns", label: "Shipping & Returns" },
      { to: "/faq", label: "FAQ" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms of Service" },
    ],
  },
];

const socialLinks = [
  store.social?.instagram && { href: store.social.instagram, label: "Instagram", Icon: InstagramIcon },
  store.social?.facebook && { href: store.social.facebook, label: "Facebook", Icon: FacebookIcon },
].filter(Boolean);

export default function Footer() {
  return (
    <footer className="bg-ink text-sand">
      {joinListUrl && (
        <div className="border-b border-sand/10">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-10">
            <div>
              <p className="eyebrow text-gold-soft">Stay in the Light</p>
              <p className="mt-3 font-display text-2xl text-sand sm:text-3xl">Be the first to see new arrivals.</p>
            </div>
            <a
              href={joinListUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-none items-center gap-2.5 border border-sand/50 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-sand transition-colors hover:bg-sand hover:text-ink"
            >
              <WhatsAppIcon className="h-4 w-4" /> Join on WhatsApp
            </a>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div className="col-span-2 lg:col-span-1">
          <p className="font-display text-2xl tracking-[0.2em] text-sand">
            KANY<span className="text-gold-soft">Ã</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand/70">
            Everyday jewellery, designed for the modern era — crafted with light, precision and intent.
          </p>
          <div className="mt-6 flex gap-4 text-sand/70">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="-m-2 p-2 transition-colors hover:text-sand">
                <Icon width={18} height={18} />
              </a>
            ))}
            {joinListUrl && (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="-m-2 p-2 transition-colors hover:text-sand"
              >
                <WhatsAppIcon width={18} height={18} />
              </a>
            )}
            <a href={`mailto:${store.email}`} aria-label="Email" className="-m-2 p-2 transition-colors hover:text-sand">
              <Mail size={18} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <p className="eyebrow text-gold-soft">{column.title}</p>
            <ul className="mt-5 space-y-2 text-sm text-sand/70">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-block py-1 transition-colors hover:text-sand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-sand/10 px-6 py-6 text-center text-xs text-sand/60">© {year} KANYÃ. All rights reserved.</div>
    </footer>
  );
}

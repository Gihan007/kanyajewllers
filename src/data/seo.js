// Page titles and descriptions in one place. Pages use them through <Seo>, and scripts/gen-route-pages.mjs writes them
// into each page's HTML file, so search engines and link previews (WhatsApp, Facebook) see them without running the app.
import { formatPrice, materialLabel, productDetails } from "./products.js";
import { store } from "../config.js";

export const SITE_URL = "https://kanyajewellers.com";
export const DEFAULT_IMAGE = `${SITE_URL}/photos/about-rope.jpg`;

export const pageSeo = {
  "/": {
    title: "KANYÃ — Water-Resistant, Tarnish-Free Jewellery in Sri Lanka",
    description:
      "Shop KANYÃ's water-resistant, tarnish-free stainless steel rings, necklaces, earrings, bracelets and anklets online in Sri Lanka. 18k gold PVD finish, hypoallergenic, island-wide delivery.",
  },
  "/shop": {
    title: "Shop Jewellery Online in Sri Lanka | KANYÃ",
    description:
      "Browse KANYÃ's collection of water-resistant, tarnish-free stainless steel jewellery: rings, necklaces, earrings, bracelets and anklets, delivered island-wide in Sri Lanka.",
  },
  "/about": {
    title: "Our Story — KANYÃ Jewellery Sri Lanka",
    description:
      "KANYÃ is an online jewellery brand in Sri Lanka offering water-resistant, tarnish-free surgical-grade stainless steel pieces made for everyday life.",
  },
  "/contact": {
    title: "Contact KANYÃ — Jewellery Orders & Support in Sri Lanka",
    description:
      "Get in touch with KANYÃ for order enquiries, sizing help or support. WhatsApp and email support for customers across Sri Lanka.",
  },
  "/build-your-story": {
    title: "Build Your Story — Layer KANYÃ Jewellery | Sri Lanka",
    description:
      "Learn how to layer and style KANYÃ's water-resistant, tarnish-free stainless steel chains, rings and bracelets to build your own everyday look.",
  },
  "/shipping-returns": {
    title: "Shipping & Returns — Island-Wide Delivery | KANYÃ Sri Lanka",
    description: `KANYÃ delivers island-wide across Sri Lanka in 2–5 working days, free on orders over ${formatPrice(store.shipping.freeOver)}, with a 6-month warranty on every piece.`,
  },
  "/care-guide": {
    title: "Jewellery Care Guide — Keep Your KANYÃ Pieces Glowing",
    description:
      "How to care for your water-resistant, tarnish-free KANYÃ jewellery: cleaning, storage and everyday wear tips for stainless steel pieces in Sri Lanka's climate.",
  },
  "/faq": {
    title: "FAQ — Orders, Delivery & Care | KANYÃ Sri Lanka",
    description:
      "Answers to common questions about ordering, payment, island-wide delivery, materials, care, returns and the 6-month warranty at KANYÃ.",
  },
  "/privacy": {
    title: "Privacy Policy | KANYÃ",
    description: "How KANYÃ collects, uses and protects your information when you visit kanyajewellers.com or place an order.",
  },
  "/terms": {
    title: "Terms of Service | KANYÃ",
    description: "The terms that apply when you shop with KANYÃ, including orders, payment, delivery, returns and warranty.",
  },
  "/cart": { title: "Your Bag | KANYÃ", description: "The pieces in your KANYÃ bag.", noindex: true },
  "/checkout": { title: "Checkout | KANYÃ", description: "Complete your KANYÃ order.", noindex: true },
  "/payment-return": { title: "Payment | KANYÃ", description: "Confirming your KANYÃ payment.", noindex: true },
};

export const notFoundSeo = {
  title: "Page Not Found | KANYÃ",
  description: "This page does not exist or is no longer available. Explore KANYÃ's water-resistant, tarnish-free jewellery.",
  noindex: true,
};

export function categorySeo(category) {
  return {
    title: `Buy ${category} Online in Sri Lanka | KANYÃ`,
    description: `Shop ${category.toLowerCase()} online in Sri Lanka from KANYÃ. Water-resistant, tarnish-free stainless steel with an 18k gold PVD finish, delivered island-wide.`,
  };
}

const absoluteUrl = (src) => (/^https?:\/\//.test(src) ? src : `${SITE_URL}${src}`);

export function productSeo(product) {
  const { rows, notes } = productDetails(product);
  const finish = rows.find((row) => row.label === "Finish")?.value || notes.find((note) => /gold/i.test(note)) || "";
  const finishText = /pvd/i.test(finish) ? " with an 18k gold PVD finish" : /gold/i.test(finish) ? " with an 18k gold-tone finish" : "";
  const material = materialLabel(product);
  // Mid-sentence: "Brass" becomes "brass", but codes such as "316L surgical steel" keep their capitals.
  const materialText = /^\d/.test(material) ? material : material.charAt(0).toLowerCase() + material.slice(1);
  return {
    title: `${product.name} — Buy Online in Sri Lanka | KANYÃ`,
    description: `${product.name} by KANYÃ: ${materialText}${finishText}. ${formatPrice(product.price)}, delivered island-wide in Sri Lanka.`,
    path: `/product/${product.id}`,
    image: absoluteUrl(product.image),
    type: "product",
  };
}

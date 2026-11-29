import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";
import { formatPrice } from "../data/products";
import { paymentMethods, store } from "../config";

const fee = formatPrice(store.shipping.fee);
const freeOver = formatPrice(store.shipping.freeOver);
const methods = paymentMethods.filter((m) => m.enabled).map((m) => m.title.toLowerCase());
const methodsText = methods.length > 1 ? `${methods.slice(0, -1).join(", ")} or ${methods[methods.length - 1]}` : methods[0] || "bank transfer";
const updated = "29 November 2026";

// FAQ: questions open and close. Policies: plain sections of text.
const pages = {
  faq: {
    eyebrow: "Help",
    title: "Frequently Asked Questions",
    intro: "Everything you need to know about ordering, delivery, materials and care.",
    sections: [
      {
        title: "Ordering & Payment",
        items: [
          ["How do I place an order?", "Add the pieces you love to your bag and go to checkout. When you place the order, WhatsApp opens with your order details — press Send so we can confirm it."],
          ["How can I pay?", `You can pay by ${methodsText}. After you place your order you will see our bank details; send us the payment slip on WhatsApp with your order number as the reference.`],
          ["When will my order be packed?", "We pack your order once your payment is confirmed, and dispatch it from Colombo within 2–5 business days."],
        ],
      },
      {
        title: "Delivery",
        items: [
          ["Where do you deliver?", "Island-wide, anywhere in Sri Lanka."],
          ["How long does delivery take?", "Colombo and suburbs: 2–3 working days. Outstation: 2–5 working days."],
          ["How much is delivery?", `A flat ${fee}, and free on orders over ${freeOver}.`],
        ],
      },
      {
        title: "Materials & Care",
        items: [
          ["What is KANYÃ jewellery made of?", "Our pieces are stainless steel with an 18k gold PVD finish and a protective coating. The exact material is listed on each product page."],
          ["Is it waterproof?", "It is water-resistant: daily handwashing and light moisture are fine. To keep the finish bright for longer, take your pieces off before swimming, showering or intense workouts."],
          ["Will it tarnish?", "Stainless steel and a PVD finish are made to resist tarnish in everyday wear. Keep perfume, lotion and harsh chemicals away from your pieces, and every piece is covered by our 6-month warranty against abnormal colour fading."],
          ["Is it hypoallergenic?", "Yes. Our stainless steel is hypoallergenic and skin-friendly for everyday wear."],
          ["Why does my piece attract a magnet?", "Stainless steel (particularly 304 grade) can become slightly magnetic during shaping and polishing. This is normal and does not affect its rust-proof, anti-tarnish quality."],
        ],
      },
      {
        title: "Returns & Warranty",
        items: [
          ["Can I return or exchange a piece?", "For hygiene reasons we cannot accept returns or exchanges for change of mind once the packaging has been opened — especially for earrings and pierced pieces."],
          ["What if my order arrives damaged or incorrect?", "Message us within 48 hours of delivery with a clear photo or unboxing video, on WhatsApp or by email, and we will arrange a free replacement."],
          ["What does the warranty cover?", "Every piece has a 6-month warranty covering manufacturing defects and abnormal colour fading under normal daily wear. Accidental breakage, scratches and damage from harsh chemicals or perfume are not covered."],
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: `This policy explains what information KANYÃ collects when you visit kanyajewellers.com or place an order, and how we use it. Last updated ${updated}.`,
    sections: [
      {
        title: "What we collect",
        paragraphs: [
          "When you place an order: your name, phone or WhatsApp number, delivery address and city, and — if you give them — your email address, postal code and order notes.",
          "When you contact us on WhatsApp or by email: the details you choose to share with us.",
          "When you browse the site: anonymous usage information through Google Analytics, such as the pages you visit, the device you use and your approximate location. Google Analytics uses cookies to do this.",
          "Your bag is saved in your own browser so it is still there when you come back. It is only sent to us when you place an order.",
        ],
      },
      {
        title: "How we use it",
        paragraphs: [
          "We use your details to confirm, pack and deliver your order, to contact you about it, and to handle replacements and warranty claims. If you give an email address, we send your order confirmation to it.",
          "Analytics information helps us understand which pages are useful so we can improve the site.",
        ],
      },
      {
        title: "Where it is kept and who sees it",
        paragraphs: [
          "Your order reaches us through WhatsApp and is saved in our private order records, which are hosted by Google.",
          "We share your name, phone number and address with the courier who delivers your parcel. We do not sell your personal information.",
          "Bank transfer payments are made through your own bank. We only see the payment slip you send us.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          `You can ask us what information we hold about you, or ask us to correct or delete it, by emailing ${store.email} or messaging us on WhatsApp.`,
          "You can block or delete cookies in your browser settings at any time.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    intro: `These terms apply when you use kanyajewellers.com or buy from KANYÃ. By placing an order, you agree to them. Last updated ${updated}.`,
    sections: [
      {
        title: "Our products",
        paragraphs: [
          "We describe and photograph every piece as accurately as we can, but colours can look slightly different from screen to screen.",
          "Gold-tone pieces have an 18k gold PVD finish; they are not solid gold. The material of each piece is listed on its product page.",
        ],
      },
      {
        title: "Prices and payment",
        paragraphs: [
          "Prices are in Sri Lankan rupees (LKR), and you pay the price shown at checkout.",
          `You can pay by ${methodsText}. We pack your order once your payment is confirmed.`,
        ],
      },
      {
        title: "Orders",
        paragraphs: [
          "Your order is placed when you send it to us on WhatsApp from the checkout. We confirm it with you on WhatsApp.",
          "If a piece becomes unavailable after you order, we will contact you to offer an alternative or a full refund.",
        ],
      },
      {
        title: "Delivery, returns and warranty",
        paragraphs: [
          "We deliver island-wide within Sri Lanka. Delivery times and charges, our returns policy and our 6-month warranty are explained on the Shipping & Returns page.",
          "Please follow our Care Guide. Damage from harsh chemicals, perfume, accidents or scratches is not covered by the warranty.",
        ],
      },
      {
        title: "Changes to these terms",
        paragraphs: ["We may update these terms from time to time. The version on this page applies to orders placed after the date shown above."],
      },
    ],
  },
};

export default function Policies({ page }) {
  const content = pages[page];
  const digits = store.whatsappNumber.replace(/\D/g, "");

  return (
    <div className="bg-aurora">
      <Seo {...pageSeo[`/${page}`]} path={`/${page}`} />
      <article className="mx-auto max-w-3xl px-6 py-20 sm:py-24 lg:px-10">
        <p className="eyebrow text-gold-deep">{content.eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl text-pearl sm:text-6xl">{content.title}</h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-mist">{content.intro}</p>

        <div className="mt-14 space-y-14">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-3xl text-pearl">{section.title}</h2>
              {section.items && (
                <div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                  {section.items.map(([question, answer]) => (
                    <details key={question} className="group py-5">
                      <summary className="summary-clean flex cursor-pointer items-start justify-between gap-6 text-pearl">
                        <span>{question}</span>
                        <Plus size={16} strokeWidth={1.6} className="mt-1 flex-none text-mist transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">{answer}</p>
                    </details>
                  ))}
                </div>
              )}
              {section.paragraphs && (
                <div className="mt-4 space-y-3 leading-relaxed text-mist">
                  {section.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-16 border-l-2 border-gold-deep bg-obsidian p-7 text-sm leading-relaxed text-mist">
          Need help?{" "}
          {digits && (
            <>
              <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
                Message us on WhatsApp
              </a>
              ,{" "}
            </>
          )}
          email{" "}
          <a href={`mailto:${store.email}`} className="text-pearl underline underline-offset-4 hover:text-gold-deep">
            {store.email}
          </a>
          , or read our{" "}
          <Link to="/shipping-returns" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
            Shipping &amp; Returns
          </Link>{" "}
          page.
        </aside>
      </article>
    </div>
  );
}

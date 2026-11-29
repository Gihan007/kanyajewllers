import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";
import { formatPrice } from "../data/products";
import { store } from "../config";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const sections = [
  {
    title: "Shipping & Delivery",
    items: [
      {
        heading: "Order Processing",
        body: "All orders are carefully packed and dispatched within 2–5 business days from Colombo, once your payment is confirmed.",
      },
      {
        heading: "Delivery Timelines",
        list: ["Colombo & suburbs: 2–3 working days", "Island-wide (outstation): 2–5 working days"],
      },
      {
        heading: "Delivery Charges",
        body: `A flat ${formatPrice(store.shipping.fee)} island-wide, and free on orders over ${formatPrice(store.shipping.freeOver)}.`,
      },
    ],
  },
  {
    title: "Returns & Exchanges",
    items: [
      {
        heading: "Hygiene & Safety Policy",
        body: "Due to strict hygiene standards, we do not accept returns or exchanges for change of mind once jewellery packaging has been opened — especially for earrings and pierced pieces.",
      },
      {
        heading: "Damaged or Incorrect Items",
        body: "If your order arrives damaged in transit or you receive the wrong item, please notify us within 48 hours of delivery with a clear photo or unboxing video via WhatsApp or email, and we will arrange a free replacement.",
      },
      {
        heading: "6-Month Warranty Coverage",
        body: "Every KANYÃ piece includes a 6-month warranty covering manufacturing defects and abnormal colour fading under normal daily wear. Accidental breakage, scratches, or damage caused by harsh chemicals or perfumes are not covered.",
      },
    ],
  },
];

export default function ShippingReturns() {
  return (
    <div className="bg-aurora">
      <Seo {...pageSeo["/shipping-returns"]} path="/shipping-returns" />
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <motion.p initial="hidden" animate="show" variants={fadeUp} className="eyebrow text-center text-gold-deep">
          Good to Know
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center font-display text-5xl text-pearl sm:text-6xl"
        >
          Shipping &amp; Returns
        </motion.h1>

        <div className="mt-16 space-y-14">
          {sections.map((section, si) => (
            <motion.div
              key={section.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: si * 0.1 }}
            >
              <h2 className="font-display text-3xl text-pearl">{section.title}</h2>
              <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {section.items.map((item) => (
                  <div key={item.heading} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                    <h3 className="eyebrow pt-0.5 text-gold-deep">{item.heading}</h3>
                    <div>
                      {item.body && <p className="text-sm leading-relaxed text-mist">{item.body}</p>}
                      {item.list && (
                        <ul className="space-y-1 text-sm leading-relaxed text-mist">
                          {item.list.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-14 text-center text-sm text-mist">
          More questions? Read our{" "}
          <Link to="/faq" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
            FAQ
          </Link>{" "}
          or{" "}
          <Link to="/contact" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
            get in touch
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

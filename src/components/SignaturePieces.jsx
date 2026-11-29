import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const ease = [0.22, 1, 0.36, 1];

// Home page "The Edit": the most precious pieces of each category, one category tab at a time.
export default function SignaturePieces({ picks }) {
  const tabs = Object.keys(picks).filter((category) => picks[category].length > 0);
  const [active, setActive] = useState(tabs[0]);
  const items = picks[active] || [];

  if (tabs.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 pb-14 pt-20 lg:px-10 lg:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="text-center"
      >
        <p className="eyebrow text-gold-deep">The Edit</p>
        <h2 className="mt-3 font-display text-4xl text-pearl sm:text-5xl">Signature Pieces</h2>
        <div role="tablist" aria-label="Signature pieces by category" className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 sm:gap-x-9">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`signature-tab-${tab}`}
              aria-selected={active === tab}
              aria-controls="signature-panel"
              onClick={() => setActive(tab)}
              className={`relative pb-2 text-[11px] uppercase tracking-[0.14em] transition-colors sm:text-xs sm:tracking-[0.18em] ${
                active === tab ? "text-pearl" : "text-mist hover:text-pearl"
              }`}
            >
              {tab}
              {active === tab && (
                <motion.span
                  layoutId="signature-tab-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 bottom-0 h-px bg-gold-deep"
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        key={active}
        id="signature-panel"
        role="tabpanel"
        aria-labelledby={`signature-tab-${active}`}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4"
      >
        {items.map((p) => (
          <motion.div
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 28 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
            }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-14 text-center">
        <Link
          to={`/shop?category=${active}`}
          className="btn-outline-dark inline-block px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]"
        >
          Shop All {active}
        </Link>
      </div>
    </section>
  );
}

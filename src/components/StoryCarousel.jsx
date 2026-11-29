import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { allProducts, newestAcrossCategories } from "../data/products";

// Pieces that layer and stack well, taken from what is in stock today.
const layeringPieces = newestAcrossCategories(allProducts, 12, { categories: ["Necklaces", "Rings", "Bracelets"] });

export default function StoryCarousel() {
  const trackRef = useRef(null);

  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  if (layeringPieces.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <motion.div
        className="mb-10 flex flex-wrap items-end justify-between gap-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="eyebrow text-gold-deep">Layer &amp; Stack</p>
          <h2 className="mt-3 font-display text-4xl text-pearl">Start Your Stack</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
            Begin with one chain or ring, then layer lengths and mix textures until the look feels like yours.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-mist transition-colors hover:border-gold-deep hover:text-gold-deep"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-mist transition-colors hover:border-gold-deep hover:text-gold-deep"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>

      <div ref={trackRef} className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-4">
        {layeringPieces.map((p) => (
          <div key={p.id} className="w-56 flex-shrink-0 snap-start sm:w-64">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}

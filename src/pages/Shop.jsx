import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import Seo from "../components/Seo";
import { allProducts, categories, searchProducts, styles } from "../data/products";
import { categorySeo, pageSeo } from "../data/seo";

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const activeCategory = categories.includes(params.get("category")) ? params.get("category") : "All";
  const query = (params.get("q") || "").trim();
  const activeStyle = styles.find((s) => s.key === params.get("style"));
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = query ? searchProducts(allProducts, query) : [...allProducts];
    if (activeStyle) list = list.filter((p) => p.style === activeStyle.key);
    if (activeCategory !== "All") list = list.filter((p) => p.category === activeCategory);
    return [...list].sort(sorters[sort]);
  }, [activeCategory, activeStyle, query, sort]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const seo = activeCategory === "All" ? pageSeo["/shop"] : categorySeo(activeCategory);
  const heading = query ? `“${query}”` : activeCategory === "All" ? "Shop Jewellery" : activeCategory;
  const eyebrow = query ? "Search results" : activeStyle ? activeStyle.label : "The Collection";

  return (
    <div className="bg-aurora min-h-screen">
      <Seo
        title={seo.title}
        description={seo.description}
        path={activeCategory === "All" ? "/shop" : `/shop?category=${activeCategory}`}
        noindex={Boolean(query)}
      />
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-12 sm:pt-16 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow text-gold-deep">{eyebrow}</p>
          <h1 className="mt-3 font-display text-5xl text-pearl sm:text-6xl">{heading}</h1>
          {(query || activeStyle) && (
            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(params);
                next.delete("q");
                next.delete("style");
                setParams(next, { replace: true });
              }}
              className="mt-4 text-xs uppercase tracking-[0.15em] text-mist underline underline-offset-4 hover:text-pearl"
            >
              {query ? "Clear search" : "Show all styles"}
            </button>
          )}
        </motion.div>

        <div className="mt-10 border-b border-ink/10">
          <div
            role="tablist"
            aria-label="Categories"
            className="no-scrollbar -mb-px flex gap-7 overflow-x-auto pr-8 [mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:pr-0 sm:[mask-image:none]"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={activeCategory === c}
                onClick={() => update("category", c === "All" ? "" : c)}
                className={`flex-none border-b py-3 text-xs uppercase tracking-[0.15em] transition-colors ${
                  activeCategory === c ? "border-pearl text-pearl" : "border-transparent text-mist hover:text-pearl"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 text-sm text-mist">
          <p>
            {filtered.length.toLocaleString("en-LK")} {filtered.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="flex items-center gap-2">
            <span className="sr-only sm:not-sr-only sm:text-xs sm:uppercase sm:tracking-[0.15em]">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="cursor-pointer border border-ink/15 bg-panel px-3 py-2 text-xs uppercase tracking-[0.12em] text-pearl outline-none focus:border-gold-deep"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-20 text-center">
            <p className="font-display text-2xl text-pearl">
              {query
                ? `Nothing matches “${query}”.`
                : activeStyle
                  ? `The ${activeStyle.label} collection is coming soon.`
                  : "No pieces in this category yet."}
            </p>
            <Link to="/shop" className="mt-5 inline-block text-xs uppercase tracking-[0.15em] text-mist underline underline-offset-4 hover:text-pearl">
              View all jewellery
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

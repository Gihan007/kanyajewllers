import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { allProducts, formatPrice, searchProducts } from "../data/products";

// Search panel that drops down from the top of the page, with live results as you type.
export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const term = query.trim();
  const results = useMemo(() => (term ? searchProducts(allProducts, term) : []), [term]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const showAll = (e) => {
    e.preventDefault();
    if (!term) return;
    onClose();
    navigate(`/shop?q=${encodeURIComponent(term)}`);
  };

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Search jewellery">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative max-h-[100dvh] overflow-y-auto border-b border-ink/10 bg-panel shadow-xl">
        <form onSubmit={showAll} className="mx-auto flex max-w-[1600px] items-center gap-4 px-6 py-5 lg:px-16 lg:py-7">
          <Search size={20} strokeWidth={1.6} className="flex-none text-mist" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search necklaces, pearls, hoops…"
            aria-label="Search jewellery"
            className="min-w-0 flex-1 bg-transparent font-display text-2xl text-pearl outline-none placeholder:text-mist/60 sm:text-3xl [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="-mr-2 flex-none p-2 text-mist transition-colors hover:text-pearl">
            <X size={22} strokeWidth={1.6} />
          </button>
        </form>

        {term && (
          <div className="mx-auto max-w-[1600px] border-t border-ink/10 px-6 pb-10 pt-6 lg:px-16">
            {results.length === 0 ? (
              <p className="text-sm text-mist">
                Nothing matches “{term}”. Try “necklace”, “pearl” or “hoops”.
              </p>
            ) : (
              <>
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <p className="eyebrow text-gold-deep">
                    {results.length} {results.length === 1 ? "piece" : "pieces"}
                  </p>
                  <Link
                    to={`/shop?q=${encodeURIComponent(term)}`}
                    onClick={onClose}
                    className="underline-grow text-xs uppercase tracking-[0.18em] text-pearl"
                  >
                    See all results
                  </Link>
                </div>
                <ul className="grid grid-cols-3 gap-x-4 gap-y-6 lg:grid-cols-6">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.id}`} onClick={onClose} className="group block">
                        <div className="aspect-[4/5] overflow-hidden bg-cream">
                          <img
                            src={p.image}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        </div>
                        <p className="mt-2 line-clamp-2 font-display text-[15px] font-medium leading-snug text-pearl sm:text-base">{p.name}</p>
                        <p className="mt-0.5 text-xs text-mist">{formatPrice(p.price)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

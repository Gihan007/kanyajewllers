import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Truck, ZoomIn } from "lucide-react";
import Lightbox from "../components/Lightbox";
import { useToast } from "../context/ToastContext";
import { allProducts, getProductById, formatPrice, materialLabel, productDetails } from "../data/products";
import { productSeo } from "../data/seo";
import { store } from "../config";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import Seo, { SITE_URL } from "../components/Seo";

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  if (!product) return <MissingProduct />;
  // A new key for each product starts it with fresh choices (first photo, quantity 1, first available option).
  return <ProductView key={product.id} product={product} />;
}

function MissingProduct() {
  return (
    <div className="bg-aurora flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <Seo title="Piece Not Found | KANYÃ" description="This piece is no longer available at KANYÃ." path="/shop" noindex />
      <p className="eyebrow text-gold-deep">No longer available</p>
      <h1 className="mt-4 font-display text-4xl text-pearl sm:text-5xl">This piece has found its home</h1>
      <p className="mt-4 max-w-md text-mist">It is no longer in our collection, but there are many more to discover.</p>
      <Link to="/shop" className="btn-dark mt-9 inline-block px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]">
        Shop Jewellery
      </Link>
    </div>
  );
}

function AccordionItem({ title, defaultOpen = false, children }) {
  return (
    <details open={defaultOpen} className="group py-5">
      <summary className="summary-clean flex cursor-pointer items-center justify-between text-xs uppercase tracking-[0.18em] text-pearl">
        {title}
        <Plus size={14} strokeWidth={1.6} className="transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="mt-4 text-sm leading-relaxed text-mist">{children}</div>
    </details>
  );
}

function ProductView({ product }) {
  const { addItem } = useCart();
  const toast = useToast();
  const availableVariants = product.variants?.filter((variant) => variant.available) || [];
  const variantOptions = (product.options || []).filter((option) => option.values?.length > 1);
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const first = availableVariants[0];
    return first ? Object.fromEntries((product.options || []).map((o) => [o.position, first.options?.[o.position - 1]])) : {};
  });
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [viewer, setViewer] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const addRef = useRef(null);

  const selectedVariant =
    availableVariants.find((variant) =>
      variantOptions.every((option) => !selectedOptions[option.position] || variant.options?.[option.position - 1] === selectedOptions[option.position])
    ) || availableVariants[0];
  const purchasable = product.variants?.length ? Boolean(selectedVariant) : true;
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const { rows, notes } = productDetails(product);
  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  // Show the sticky bottom bar once the main "Add to Bag" button has scrolled out of view.
  useEffect(() => {
    const check = () => {
      const el = addRef.current;
      if (el) setShowBar(el.getBoundingClientRect().bottom < 0);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const seo = productSeo(product);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: gallery,
    description: seo.description,
    sku: product.id,
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/product/${product.id}`,
      priceCurrency: "LKR",
      price: product.price,
      availability: purchasable ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  const chooseOption = (option, value) => {
    const next = { ...selectedOptions, [option.position]: value };
    const match = availableVariants.find(
      (variant) =>
        variant.options?.[option.position - 1] === value &&
        variantOptions.every(
          (other) => other.position === option.position || !next[other.position] || variant.options?.[other.position - 1] === next[other.position]
        )
    );
    const chosen = match || availableVariants.find((variant) => variant.options?.[option.position - 1] === value);
    setSelectedOptions(
      chosen ? Object.fromEntries((product.options || []).map((entry) => [entry.position, chosen.options?.[entry.position - 1]])) : next
    );
  };

  const handleAdd = () => {
    if (!purchasable) return;
    const item =
      variantOptions.length && selectedVariant
        ? { ...product, cartKey: `${product.id}:${selectedVariant.id}`, variantId: selectedVariant.id, variantTitle: selectedVariant.title }
        : product;
    addItem(item, qty);
    toast({
      title: "Added to bag",
      text: `${product.name}${variantOptions.length && selectedVariant ? ` · ${selectedVariant.title}` : ""}${qty > 1 ? ` × ${qty}` : ""}`,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="bg-aurora">
      <Seo {...seo} jsonLd={productJsonLd} />
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-8 lg:px-10 lg:pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-[0.15em] text-mist">
          <Link to="/shop" className="inline-block py-2 transition-colors hover:text-gold-deep">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link to={`/shop?category=${product.category}`} className="inline-block py-2 text-pearl transition-colors hover:text-gold-deep">
            {product.category}
          </Link>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <button
              type="button"
              onClick={() => setViewer(true)}
              aria-label={`Open ${product.name} photos full screen`}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-cream"
            >
              <img src={gallery[activeImage]} alt={product.name} className="aspect-[4/5] w-full object-cover" />
              <span className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-panel/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-pearl backdrop-blur">
                <ZoomIn size={13} /> Zoom
              </span>
            </button>
            {gallery.length > 1 && (
              <div className="mt-4 flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={activeImage === i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-16 overflow-hidden border transition-colors ${
                      activeImage === i ? "border-pearl" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      onError={(event) => {
                        event.currentTarget.parentElement.style.display = "none";
                      }}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <p className="eyebrow text-gold-deep">{product.category}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-pearl sm:text-5xl">{product.name}</h1>
            <p className="mt-4 text-2xl text-pearl">{formatPrice(product.price)}</p>
            <p className="mt-2 text-sm text-mist">{materialLabel(product)}</p>

            {variantOptions.length > 0 && (
              <div className="mt-8 space-y-6">
                {variantOptions.map((option) => {
                  const current = selectedOptions[option.position] || selectedVariant?.options?.[option.position - 1] || option.values[0];
                  return (
                    <fieldset key={option.name}>
                      <legend className="mb-3 text-xs uppercase tracking-[0.15em] text-pearl">
                        {option.name}: <span className="normal-case tracking-normal text-mist">{current}</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {option.values.map((value) => {
                          const inStock = product.variants?.some((variant) => variant.available && variant.options?.[option.position - 1] === value);
                          const chosen = current === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              disabled={!inStock}
                              aria-pressed={chosen}
                              onClick={() => chooseOption(option, value)}
                              className={`border px-4 py-2 text-xs transition-colors ${
                                chosen ? "border-ink bg-ink text-sand" : "border-ink/20 text-pearl hover:border-ink"
                              } disabled:cursor-not-allowed disabled:opacity-40`}
                            >
                              {value}
                              {!inStock ? " · Sold out" : ""}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  );
                })}
              </div>
            )}

            <div className="mt-8 flex items-stretch gap-3">
              <div className="flex items-center border border-ink/20">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3.5 text-mist hover:text-pearl" aria-label="Decrease quantity">
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-pearl" aria-live="polite">
                  {qty}
                </span>
                <button onClick={() => setQty((q) => q + 1)} className="p-3.5 text-mist hover:text-pearl" aria-label="Increase quantity">
                  <Plus size={14} />
                </button>
              </div>

              <button
                ref={addRef}
                onClick={handleAdd}
                disabled={!purchasable}
                className="btn-dark flex-1 py-4 text-xs font-medium uppercase tracking-[0.18em] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {!purchasable ? "Sold Out" : added ? "Added to Bag ✓" : "Add to Bag"}
              </button>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-mist">
              <li className="flex items-center gap-3">
                <Truck size={16} strokeWidth={1.6} className="flex-none text-gold-deep" />
                Island-wide delivery · free on orders over {formatPrice(store.shipping.freeOver)}
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck size={16} strokeWidth={1.6} className="flex-none text-gold-deep" />
                6-month warranty on every piece
              </li>
            </ul>

            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {(rows.length > 0 || notes.length > 0) && (
                <AccordionItem title="Details" defaultOpen>
                  {rows.length > 0 && (
                    <dl className="grid grid-cols-[minmax(6.5rem,auto)_1fr] gap-x-5 gap-y-3">
                      {rows.map((row) => (
                        <Fragment key={row.label}>
                          <dt className="text-pearl">{row.label}</dt>
                          <dd>{row.value}</dd>
                        </Fragment>
                      ))}
                    </dl>
                  )}
                  {notes.length > 0 && (
                    <ul className={`list-disc space-y-1.5 pl-5 ${rows.length ? "mt-4" : ""}`}>
                      {notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}
                </AccordionItem>
              )}
              <AccordionItem title="Care">
                Water-resistant for everyday wear. To keep the finish bright, take your piece off before swimming, showering
                or workouts, and let perfume and lotion dry before you put it on.{" "}
                <Link to="/care-guide" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
                  Read the care guide
                </Link>
              </AccordionItem>
              <AccordionItem title="Delivery & Returns">
                Packed and dispatched from Colombo within 2–5 business days, then delivered island-wide in 2–5 working days.
                Delivery is {formatPrice(store.shipping.fee)}, or free on orders over {formatPrice(store.shipping.freeOver)}. If a
                piece arrives damaged or incorrect, tell us within 48 hours for a free replacement.{" "}
                <Link to="/shipping-returns" className="text-pearl underline underline-offset-4 hover:text-gold-deep">
                  Shipping &amp; returns
                </Link>
              </AccordionItem>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="mb-10 font-display text-3xl text-pearl sm:text-4xl">You May Also Like</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {viewer && (
        <Lightbox images={gallery} index={activeImage} alt={product.name} onChange={setActiveImage} onClose={() => setViewer(false)} />
      )}

      {/* Sticky bar for phones: keeps price and Add to Bag in reach while reading */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-panel/95 px-4 py-3 backdrop-blur transition-transform duration-300 lg:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!showBar}
      >
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-base font-medium text-pearl">{product.name}</p>
            <p className="text-sm text-mist">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!purchasable}
            tabIndex={showBar ? 0 : -1}
            className="btn-dark px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {!purchasable ? "Sold Out" : added ? "Added ✓" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}

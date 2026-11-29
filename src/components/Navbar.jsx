import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";
import SearchOverlay from "./SearchOverlay";

const menuCategories = ["Necklaces", "Earrings", "Rings", "Bracelets", "Anklets"];
const brandLetters = "KANY".split("");

const brandStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.4 } },
};

const brandLetter = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const simpleLinks = [
  { to: "/build-your-story", label: "Build Your Story" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled && !open;
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkIdle = transparent ? "text-sand/85 hover:text-sand" : "text-pearl/75 hover:text-gold-deep";
  const linkActive = transparent ? "text-sand" : "text-gold-deep";
  const iconColor = transparent ? "text-sand/90 hover:text-sand" : "text-pearl/80 hover:text-gold-deep";
  const navLink = ({ isActive }) =>
    `font-sans text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? linkActive : linkIdle}`;

  return (
    <header
      className={`${isHome ? "fixed" : "sticky"} top-0 inset-x-0 z-50 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "bg-panel shadow-sm"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-[1600px] items-center justify-between border-b px-6 py-5 lg:px-16 ${
          transparent ? "border-transparent" : "border-ink/10"
        }`}
      >
        <Link
          to="/"
          aria-label="KANYÃ home"
          className={`font-display text-2xl tracking-[0.2em] ${transparent ? "text-sand" : "text-pearl"}`}
        >
          {isHome ? (
            <motion.span className="inline-flex" variants={brandStagger} initial="hidden" animate="show">
              {brandLetters.map((letter, i) => (
                <motion.span key={i} variants={brandLetter}>
                  {letter}
                </motion.span>
              ))}
              <motion.span variants={brandLetter} className={transparent ? "text-gold-soft" : "text-gradient-gold"}>
                Ã
              </motion.span>
            </motion.span>
          ) : (
            <>
              KANY<span className={transparent ? "text-gold-soft" : "text-gradient-gold"}>Ã</span>
            </>
          )}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLink}>
            Home
          </NavLink>

          <div className="relative" onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
            <NavLink to="/shop" className={({ isActive }) => `flex items-center gap-1 ${navLink({ isActive })}`}>
              Shop <ChevronDown size={12} />
            </NavLink>

            {shopOpen && (
              <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3">
                <div className="border border-ink/10 bg-panel p-7 shadow-xl">
                  <ul className="space-y-3">
                    {menuCategories.map((c) => (
                      <li key={c}>
                        <Link
                          to={`/shop?category=${c}`}
                          onClick={() => setShopOpen(false)}
                          className="text-xs uppercase tracking-[0.15em] text-mist transition-colors hover:text-gold-deep"
                        >
                          {c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/shop"
                    onClick={() => setShopOpen(false)}
                    className="mt-6 block border-t border-ink/10 pt-5 text-xs uppercase tracking-[0.15em] text-pearl transition-colors hover:text-gold-deep"
                  >
                    View All Jewellery →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {simpleLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={navLink}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              setOpen(false);
              setSearchOpen(true);
            }}
            className={`-m-1 p-1 transition-colors ${iconColor}`}
          >
            <Search size={19} strokeWidth={1.6} />
          </button>
          <Link to="/cart" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} className={`relative -m-1 p-1 transition-colors ${iconColor}`}>
            <ShoppingBag size={19} strokeWidth={1.6} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-deep px-1 text-[10px] font-semibold text-sand">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className={`-mr-2 p-2 md:hidden ${transparent ? "text-sand" : "text-pearl/80"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-panel px-6 py-4 md:hidden">
          <div className="flex flex-col">
            <NavLink
              to="/"
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) => `py-3 font-sans text-sm uppercase tracking-[0.15em] ${isActive ? "text-gold-deep" : "text-pearl"}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              end
              onClick={() => setOpen(false)}
              className={({ isActive }) => `py-3 font-sans text-sm uppercase tracking-[0.15em] ${isActive ? "text-gold-deep" : "text-pearl"}`}
            >
              Shop
            </NavLink>
            <div className="mb-1 flex flex-col border-l border-ink/10 pl-4">
              {menuCategories.map((c) => (
                <Link
                  key={c}
                  to={`/shop?category=${c}`}
                  onClick={() => setOpen(false)}
                  className="py-2.5 font-sans text-xs uppercase tracking-[0.12em] text-mist"
                >
                  {c}
                </Link>
              ))}
            </div>
            {simpleLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 font-sans text-sm uppercase tracking-[0.15em] ${isActive ? "text-gold-deep" : "text-pearl"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

      {searchOpen && <SearchOverlay onClose={closeSearch} />}
    </header>
  );
}

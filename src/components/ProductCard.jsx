import { Link, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../data/products";

// The one product tile used across the site: photo (second photo on hover), name and price, with a quick "add" action.
export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const toast = useToast();
  const needsChoice = product.options?.some((option) => option.values?.length > 1);
  const available = product.variants?.find((variant) => variant.available);
  const soldOut = product.variants?.length > 0 && !available;
  const hoverImage = product.gallery?.find((image) => image && image !== product.image);
  const actionLabel = needsChoice ? "Choose options" : "Add to bag";

  const quickAdd = () => {
    if (needsChoice) {
      navigate(`/product/${product.id}`);
      return;
    }
    if (soldOut) return;
    const item = available
      ? { ...product, cartKey: `${product.id}:${available.id}`, variantId: available.id, variantTitle: available.title }
      : product;
    addItem(item);
    toast({
      title: "Added to bag",
      text: `${product.name}${available && available.title !== "Default Title" ? ` · ${available.title}` : ""}`,
      image: product.image,
    });
  };

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-cream">
        <Link to={`/product/${product.id}`} className="block aspect-[4/5]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>
        {soldOut ? (
          <span className="absolute left-3 top-3 bg-panel/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-pearl">
            Sold out
          </span>
        ) : (
          <>
            {/* Phones: small round button. Larger screens: a bar that appears on hover. */}
            <button
              type="button"
              onClick={quickAdd}
              aria-label={`${actionLabel}: ${product.name}`}
              className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-panel/90 text-pearl shadow-sm backdrop-blur md:hidden"
            >
              <Plus size={16} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={quickAdd}
              aria-label={`${actionLabel}: ${product.name}`}
              className="absolute inset-x-3 bottom-3 hidden translate-y-2 bg-panel/95 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-pearl opacity-0 backdrop-blur transition duration-300 hover:bg-ink hover:text-sand focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block"
            >
              {actionLabel}
            </button>
          </>
        )}
      </div>
      <h3 className="mt-4 line-clamp-2 font-display text-[17px] font-medium leading-snug text-pearl sm:text-lg">
        <Link to={`/product/${product.id}`} className="transition-colors hover:text-gold-deep">
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-mist">{formatPrice(product.price)}</p>
    </article>
  );
}

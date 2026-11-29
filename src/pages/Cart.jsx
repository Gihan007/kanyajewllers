import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { pageSeo } from "../data/seo";
import { store } from "../config";
import Seo from "../components/Seo";

function QtyStepper({ item, updateQty }) {
  return (
    <div className="flex items-center border border-ink/20">
      <button onClick={() => updateQty(item.cartKey || item.id, item.qty - 1)} className="p-2.5 text-mist hover:text-pearl" aria-label="Decrease">
        <Minus size={14} />
      </button>
      <span className="w-8 text-center text-pearl">{item.qty}</span>
      <button onClick={() => updateQty(item.cartKey || item.id, item.qty + 1)} className="p-2.5 text-mist hover:text-pearl" aria-label="Increase">
        <Plus size={14} />
      </button>
    </div>
  );
}

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = subtotal >= store.shipping.freeOver ? 0 : store.shipping.fee;
  const toFreeShipping = store.shipping.freeOver - subtotal;

  if (items.length === 0) {
    return (
      <div className="bg-aurora flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <Seo {...pageSeo["/cart"]} path="/cart" />
        <h1 className="font-display text-4xl text-pearl sm:text-5xl">Your bag is empty</h1>
        <p className="mt-3 text-mist">Discover pieces designed to catch the light.</p>
        <Link to="/shop" className="btn-dark mt-9 inline-flex items-center gap-2 px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]">
          Shop Now <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-aurora min-h-screen">
      <Seo {...pageSeo["/cart"]} path="/cart" />
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10">
        <h1 className="font-display text-4xl text-pearl sm:text-5xl">Your Bag</h1>

        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10 sm:mt-10">
          {items.map((item) => (
            <div key={item.cartKey || item.id} className="py-5">
              <div className="flex gap-4 sm:gap-6">
                <Link to={`/product/${item.id}`} className="flex-shrink-0 bg-cream">
                  <img src={item.image} alt={item.name} className="h-24 w-20 object-cover sm:h-28 sm:w-24" />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/product/${item.id}`} className="font-display text-lg font-medium leading-snug text-pearl hover:text-gold-deep sm:text-xl">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-mist">{formatPrice(item.price)}</p>
                      {item.variantTitle && item.variantTitle !== "Default Title" && <p className="mt-1 text-xs text-mist">{item.variantTitle}</p>}
                    </div>
                    <button
                      onClick={() => removeItem(item.cartKey || item.id)}
                      className="-mr-2 -mt-2 flex-shrink-0 p-2 text-mist hover:text-red-700 sm:hidden"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={18} strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 sm:hidden">
                    <QtyStepper item={item} updateQty={updateQty} />
                    <p className="text-pearl">{formatPrice(item.price * item.qty)}</p>
                  </div>
                </div>

                <div className="hidden items-center gap-6 sm:flex">
                  <QtyStepper item={item} updateQty={updateQty} />
                  <p className="w-24 text-right text-pearl">{formatPrice(item.price * item.qty)}</p>
                  <button onClick={() => removeItem(item.cartKey || item.id)} className="p-1 text-mist hover:text-red-700" aria-label={`Remove ${item.name}`}>
                    <Trash2 size={18} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-3 sm:items-end">
          <div className="flex w-full justify-between text-mist sm:w-80">
            <span>Subtotal</span>
            <span className="text-pearl">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex w-full justify-between text-sm text-mist sm:w-80">
            <span>Delivery</span>
            <span className="text-pearl">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          {shipping > 0 && (
            <p className="w-full text-xs text-mist sm:w-80 sm:text-right">
              Add {formatPrice(toFreeShipping)} more for free island-wide delivery.
            </p>
          )}
          <Link
            to="/checkout"
            className="btn-dark mt-3 flex w-full items-center justify-center gap-2 py-4 text-xs font-medium uppercase tracking-[0.18em] sm:w-80"
          >
            Checkout <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

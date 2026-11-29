import { useLocation } from "react-router-dom";
import { store } from "../config";
import { WhatsAppIcon } from "./icons";

// Floating chat shortcut. Hidden on checkout-type pages; sits higher on product pages (where the sticky bar sits).
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  if (!store.whatsappNumber) return null;
  if (pathname.startsWith("/checkout") || pathname.startsWith("/payment-return")) return null;

  const onProduct = pathname.startsWith("/product/");
  const digits = store.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent("Hi KANYÃ, I have a question about your jewellery.");

  return (
    <a
      href={`https://wa.me/${digits}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-sand shadow-[0_12px_30px_-10px_rgba(47,66,55,0.65)] ring-1 ring-sand/25 transition duration-300 hover:-translate-y-0.5 hover:bg-gold-deep ${
        onProduct ? "bottom-24 lg:bottom-5" : "bottom-5"
      }`}
    >
      <WhatsAppIcon className="h-[22px] w-[22px]" />
    </a>
  );
}

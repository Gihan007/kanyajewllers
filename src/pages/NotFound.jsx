import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { notFoundSeo } from "../data/seo";

export default function NotFound() {
  return (
    <div className="bg-aurora flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <Seo {...notFoundSeo} path="/404" />
      <p className="eyebrow text-gold-deep">Page not found</p>
      <h1 className="mt-4 font-display text-5xl text-pearl sm:text-6xl">This page has moved on</h1>
      <p className="mt-4 max-w-md leading-relaxed text-mist">
        The page you are looking for doesn't exist or is no longer available.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="btn-dark inline-block px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]">
          Shop Jewellery
        </Link>
        <Link to="/" className="btn-outline-dark inline-block px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

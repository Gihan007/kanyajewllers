import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { store } from "../config";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";

const inputClass =
  "w-full border border-ink/15 bg-panel px-4 py-3 text-sm text-pearl placeholder:text-mist/60 outline-none transition-colors focus:border-gold-deep";

const phoneDigits = store.whatsappNumber.replace(/\D/g, "");
const phoneDisplay = `+${phoneDigits.slice(0, 2)} ${phoneDigits.slice(2, 4)} ${phoneDigits.slice(4, 7)} ${phoneDigits.slice(7)}`;

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Website enquiry",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("subject") ? `Subject: ${f.get("subject")}` : null,
      "",
      f.get("message"),
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(`https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <div className="bg-aurora min-h-screen">
      <Seo {...pageSeo["/contact"]} path="/contact" />
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
        <p className="eyebrow text-gold-deep">Get in Touch</p>
        <h1 className="mt-3 font-display text-5xl text-pearl sm:text-6xl">Contact Us</h1>
        <p className="mt-4 max-w-xl leading-relaxed text-mist">
          Questions about a piece, sizing or your order? Send us a message and we will reply on WhatsApp.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            <div className="flex items-start gap-4">
              <Mail className="mt-1 text-gold-deep" size={20} strokeWidth={1.6} />
              <div>
                <p className="text-pearl">Email</p>
                <a href={`mailto:${store.email}`} className="text-sm text-mist hover:text-pearl">
                  {store.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 text-gold-deep" size={20} strokeWidth={1.6} />
              <div>
                <p className="text-pearl">Phone &amp; WhatsApp</p>
                <a href={`tel:+${phoneDigits}`} className="text-sm text-mist hover:text-pearl">
                  {phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {sent ? (
              <div className="border border-ink/10 bg-panel p-10 text-center">
                <h2 className="font-display text-3xl text-pearl">Almost there</h2>
                <p className="mt-3 text-mist">
                  WhatsApp should have opened with your message ready to send — just press send. You can also email us at{" "}
                  {store.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 border border-ink/10 bg-panel p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required name="name" placeholder="Name" autoComplete="name" aria-label="Name" className={inputClass} />
                  <input required name="email" type="email" placeholder="Email" autoComplete="email" aria-label="Email" className={inputClass} />
                </div>
                <input name="subject" placeholder="Subject" aria-label="Subject" className={inputClass} />
                <textarea required name="message" rows={5} placeholder="Your message" aria-label="Message" className={inputClass} />
                <button type="submit" className="btn-dark px-9 py-3.5 text-xs font-medium uppercase tracking-[0.18em]">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

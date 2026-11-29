import { motion } from "framer-motion";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const values = [
  {
    title: "Curated Drops",
    desc: "Sourced in small, intentional batches to ensure unique pieces and zero unnecessary waste.",
  },
  {
    title: "Water-Resistant & Tarnish-Free",
    desc: "Crafted from durable premium stainless steel with an 18k gold PVD finish, made to handle handwashing, rain and daily wear without losing its shine.",
  },
  {
    title: "Effortless Everyday",
    desc: "Lightweight, skin-friendly, and versatile pieces made to transition seamlessly from morning coffee to evening plans.",
  },
];

export default function About() {
  return (
    <div className="bg-aurora">
      <Seo {...pageSeo["/about"]} path="/about" />
      <section className="mx-auto max-w-5xl px-6 py-24 text-center lg:px-10">
        <motion.p initial="hidden" animate="show" variants={fadeUp} className="eyebrow text-gold-deep">
          Our Story
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="mt-4 font-display text-5xl text-pearl sm:text-6xl"
        >
          Crafted for the <span className="text-gradient-gold italic">modern minimalist.</span>
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl leading-relaxed text-mist"
        >
          KANYÃ was founded on a simple idea: everyday luxury shouldn't be fragile. Every piece we curate blends a clean,
          modern aesthetic with water-resistant, tarnish-free surgical-grade stainless steel — built for the way you
          actually live, move, and shine every day.
        </motion.p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 sm:grid-cols-3 lg:px-10">
        {values.map((item, i) => (
          <motion.div
            key={item.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: i * 0.1 }}
            className="border border-ink/10 bg-panel p-8"
          >
            <h3 className="font-display text-2xl text-pearl">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-mist">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="border-t border-ink/10 bg-obsidian">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-14">
            <img
              src="/photos/about-rope.jpg"
              alt="KANYÃ rings on rope"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[50%_60%]"
            />
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-gold-deep">The Philosophy</p>
              <h2 className="mt-3 font-display text-4xl text-pearl">Jewellery that keeps up with you.</h2>
              <p className="mt-5 leading-relaxed text-mist">
                We believe you shouldn't have to think twice about your jewellery before diving into a busy day. By
                focusing on durable stainless steel with a warm, earthy 18k gold PVD finish, KANYÃ brings you effortless
                staple pieces made to be worn every day — handwashing, rain and all.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { motion } from "framer-motion";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const tips = [
  {
    heading: "Everyday Water & Moisture",
    body: "Built to handle daily handwashing and light moisture. To preserve mirror shine for years, remove your pieces before swimming in chlorinated pools, ocean water, or showering.",
  },
  {
    heading: "Perfumes, Lotions & Soaps",
    body: "Apply fragrances, body lotions, and hair products first and let them dry before putting on your jewellery. Avoid direct contact with harsh soaps or household cleaners.",
  },
  {
    heading: "Workouts & Heavy Activity",
    body: "Take pieces off before intense gym sessions or heavy lifting to prevent sweat buildup and accidental scratches.",
  },
  {
    heading: "Gentle Cleaning",
    body: "After wear, wipe your jewellery softly with a clean, dry microfibre cloth to remove natural skin oils and dust. Avoid abrasive cloths or chemical jewellery dips.",
  },
  {
    heading: "Safe Storage",
    body: "Keep each piece tucked inside its soft KANYÃ pouch when not in use to prevent tangling and surface friction.",
  },
];

export default function CareGuide() {
  return (
    <div className="bg-aurora">
      <Seo {...pageSeo["/care-guide"]} path="/care-guide" />
      <section className="mx-auto max-w-4xl px-6 py-24 lg:px-10">
        <motion.p initial="hidden" animate="show" variants={fadeUp} className="eyebrow text-center text-gold-deep">
          Keep It Glowing
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center font-display text-5xl text-pearl sm:text-6xl"
        >
          Caring for Your KANYÃ Pieces
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-mist"
        >
          Every KANYÃ design is crafted from fine stainless steel with an 18k PVD gold plating and a protective E-coating
          layer — engineered to be water-resistant, hypoallergenic, and tarnish-free for everyday living. A few simple
          habits will keep your pieces glowing season after season:
        </motion.p>

        <div className="mt-14 grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-2">
          {tips.map((tip, i) => (
            <motion.div
              key={tip.heading}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.08 }}
              className="bg-panel p-7"
            >
              <h3 className="eyebrow text-gold-deep">{tip.heading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{tip.body}</p>
            </motion.div>
          ))}
          <div className="hidden bg-panel sm:block" aria-hidden="true" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-14 border-l-2 border-gold-deep bg-obsidian p-7"
        >
          <p className="eyebrow text-gold-deep">Good to Know</p>
          <h3 className="mt-3 font-display text-2xl text-pearl">Why Stainless Steel May Attract a Magnet</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            Genuine stainless steel (particularly 304 grade) can develop a slight magnetic pull during precision shaping and
            polishing. This is a completely normal physical property of cold-worked stainless steel and does not affect its
            rust-proof, anti-tarnish quality.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

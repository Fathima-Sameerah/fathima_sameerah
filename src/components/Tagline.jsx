import { motion, useReducedMotion } from "framer-motion";
import { TAGLINE } from "../data";

// Each word lights up as it scrolls into view.
export default function Tagline() {
  const reduce = useReducedMotion();
  return (
    <section className="w tagline-section" aria-label="Tagline">
      <p className="tag">
        {TAGLINE.split(" ").map((word, i) => (
          <motion.span key={i} style={{ display: "inline-block", marginRight: ".28em" }}
            initial={{ opacity: reduce ? 1 : 0.3 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }} transition={{ duration: 0.5 }}>
            {word}
          </motion.span>
        ))}
      </p>
    </section>
  );
}

import { motion } from "framer-motion";
import { fadeUp } from "../animations";

/**
 * Shared "eyebrow + heading + description" block used at the top of
 * most sections across the site (gold rule / eyebrow / display heading).
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center", // "center" | "left"
  className = "",
}) {
  const alignClasses =
    align === "center"
      ? "text-center items-center mx-auto"
      : "text-left items-start";

  return (
    <motion.div
      className={`flex flex-col gap-4 max-w-2xl ${alignClasses} ${className}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div variants={fadeUp} className="flex items-center gap-3">
        <span className="gold-rule"></span>
        <span className="eyebrow tracking-[0.24em]">{eyebrow}</span>
        {align === "center" && <span className="gold-rule"></span>}
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl md:text-5xl leading-[1.05] text-emerald-deep"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className="text-muted-foreground text-base md:text-lg leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

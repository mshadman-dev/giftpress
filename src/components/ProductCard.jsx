import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import { hoverLift, hoverZoom, staggerItem } from "../animations";

const BADGE_STYLES = {
  "Best Seller": "bg-emerald-deep text-cream",
  "New Arrival": "bg-gold text-charcoal",
  Premium: "bg-charcoal text-cream",
};

export default function ProductCard({ product }) {
  const { title, image, badge, description, price } = product;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className="card-lux group flex flex-col relative overflow-hidden"
      variants={staggerItem}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={prefersReducedMotion ? { scale: 1 } : hoverLift}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent transition-colors duration-300 group-hover:border-gold/50"
        initial={false}
        animate={{
          boxShadow: prefersReducedMotion ? "none" : "inset 0 0 0 1px rgba(212,175,55,0.12)",
        }}
      />
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          whileHover={prefersReducedMotion ? { scale: 1 } : hoverZoom}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span
            className={`absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full ${
              BADGE_STYLES[badge] ?? "bg-emerald-deep text-cream"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl leading-snug">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-soft">From</div>
            <div className="font-display text-xl text-emerald-deep">₹{price}</div>
          </div>
          <motion.a
            href={getWhatsAppLink(title)}
            target="_blank"
            rel="noreferrer"
            whileHover={
              prefersReducedMotion
                ? { scale: 1 }
                : { y: -2, scale: 1.01, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }
            }
            whileTap={{ scale: 0.98 }}
            initial={false}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-deep text-cream px-4 py-2.5 text-xs tracking-wide hover:bg-charcoal transition-colors"
          >
            <MessageCircle size={14} /> Order
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import { buttonHover, fadeUp, hoverLift, hoverZoom } from "../animations";
import { useCursorGlow, useParallaxCard } from "../hooks/useMicroInteractions";

const BADGE_STYLES = {
  "Best Seller": "bg-emerald-deep text-cream",
  "New Arrival": "bg-gold text-charcoal",
  Premium: "bg-charcoal text-cream",
};

export default function ProductCard({ product }) {
  const { title, image, badge, description, price } = product;
  const parallax = useParallaxCard();
  const glow = useCursorGlow();

  return (
    <motion.article
      className="card-lux group flex flex-col relative overflow-hidden"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={hoverLift}
      style={{ x: parallax.x, y: parallax.y, rotateX: parallax.rotateX, rotateY: parallax.rotateY, scale: parallax.scale }}
      onMouseMove={(event) => {
        parallax.onMove(event);
        glow.onMove(event);
      }}
      onMouseLeave={() => {
        parallax.onLeave();
        glow.onLeave();
      }}
    >
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(220px circle at ${glow.glow.x}px ${glow.glow.y}px, rgba(255,255,255,0.18), transparent 65%)`,
          opacity: glow.glow.opacity,
        }}
      />
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          whileHover={hoverZoom}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
            <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-soft">
              From
            </div>
            <div className="font-display text-xl text-emerald-deep">₹{price}</div>
          </div>
          <motion.a
            href={getWhatsAppLink(title)}
            target="_blank"
            rel="noreferrer"
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-deep text-cream px-4 py-2.5 text-xs tracking-wide hover:bg-charcoal transition-colors"
          >
            <MessageCircle size={14} /> Order
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

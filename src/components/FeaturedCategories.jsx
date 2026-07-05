import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { featuredCategories } from "../data/categories";
import { fadeUp, hoverLift, hoverZoom, staggerContainer, staggerItem } from "../animations";
import { useCursorGlow, useParallaxCard } from "../hooks/useMicroInteractions";

function CategoryCard({ category }) {
  const prefersReducedMotion = useReducedMotion();
  const parallax = useParallaxCard();
  const glow = useCursorGlow();

  return (
    <motion.div
      variants={staggerItem}
      whileHover={prefersReducedMotion ? { scale: 1 } : hoverLift}
      style={{
        x: parallax.x,
        y: parallax.y,
        rotateX: parallax.rotateX,
        rotateY: parallax.rotateY,
        scale: parallax.scale,
      }}
      onMouseMove={(event) => {
        parallax.onMove(event);
        glow.onMove(event);
      }}
      onMouseLeave={() => {
        parallax.onLeave();
        glow.onLeave();
      }}
      className="group card-lux relative aspect-[4/5] overflow-hidden"
    >
      <Link to="/shop" className="block h-full">
        <motion.div
          className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(220px circle at ${glow.glow.x}px ${glow.glow.y}px, rgba(255,255,255,0.16), transparent 65%)`,
            opacity: glow.glow.opacity,
          }}
        />
        <motion.img
          src={category.image}
          alt={category.title}
          loading="lazy"
          whileHover={prefersReducedMotion ? { scale: 1 } : hoverZoom}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-cream">
          <div className="font-display text-xl md:text-2xl">{category.title}</div>
          <div className="mt-1 text-xs md:text-sm text-cream/80 line-clamp-2">
            {category.description}
          </div>
          <div className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-soft group-hover:gap-3 transition-all">
            Discover <ArrowRight size={14} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FeaturedCategories() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -8]);

  return (
    <motion.section
      className="container-lux py-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div style={{ y: parallaxY }}>
        <SectionHeading
          eyebrow="The Collection"
          title="Featured categories"
          description="From artisan hampers to personalized keepsakes — every piece is styled with intention."
        />
      </motion.div>

      <motion.div
        className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {featuredCategories.map((category) => (
          <CategoryCard key={category.title} category={category} />
        ))}
      </motion.div>
    </motion.section>
  );
}

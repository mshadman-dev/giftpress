import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { featuredCategories } from "../data/categories";
import { fadeUp, hoverLift, hoverZoom, staggerContainer, staggerItem } from "../animations";

function CategoryCard({ category }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={staggerItem}
      whileHover={prefersReducedMotion ? { scale: 1 } : hoverLift}
      className="group card-lux relative aspect-[4/5] overflow-hidden rounded-[1.5rem]"
    >
      <Link to="/shop" className="block h-full">
        <motion.img
          src={category.image}
          alt={category.title}
          loading="lazy"
          whileHover={prefersReducedMotion ? { scale: 1 } : hoverZoom}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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

  return (
    <motion.section
      className="container-lux py-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <div>
        <SectionHeading
          eyebrow="The Collection"
          title="Featured categories"
          description="From artisan hampers to personalized keepsakes — every piece is styled with intention."
        />
      </div>

      <motion.div
        className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
      >
        {featuredCategories.map((category) => (
          <CategoryCard key={category.title} category={category} />
        ))}
      </motion.div>
    </motion.section>
  );
}

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { fadeLeft, fadeRight, staggerContainer, staggerItem, buttonHover, hoverZoom, revealMask } from "../animations";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, Star } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import heroImage from "../assets/hero-BWevJdbL.jpg";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -12]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -6]);

  return (
    <motion.section className="relative overflow-hidden" initial="hidden" animate="visible">
      <div className="container-lux pt-10 lg:pt-16 pb-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div className="max-w-xl" variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem} className="flex items-center gap-3">
            <span className="gold-rule"></span>
            <span className="eyebrow">Premium Gifting · Udupi</span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[0.98] text-emerald-deep"
          >
            Every Gift <em className="not-italic text-gold">Tells</em> a Story.
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-6 text-lg text-muted-foreground leading-relaxed"
          >
            Beautifully crafted hampers, bouquets, personalized gifts and
            celebration boxes designed to make every occasion unforgettable.
          </motion.p>

          <motion.div variants={staggerItem} className="mt-9 flex flex-wrap gap-3">
            <motion.a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              whileHover={prefersReducedMotion ? { scale: 1 } : buttonHover}
              whileTap={{ scale: 0.98 }}
              className="btn-emerald"
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </motion.a>

            <motion.div whileHover={prefersReducedMotion ? { scale: 1 } : buttonHover} whileTap={{ scale: 0.98 }}>
              <Link to="/shop" className="btn-outline-emerald">
                Explore Collection <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerItem}
            transition={{ delay: 0.18, duration: 0.7 }}
            className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 6 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>

            <span>Loved by 2,000+ happy customers</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.12, duration: 0.75 }}
        >
          <motion.div
            style={{ y: parallaxY }}
            className="absolute -inset-6 bg-gold/10 rounded-[2rem] -rotate-2"
            aria-hidden="true"
          ></motion.div>

          <motion.div
            variants={revealMask}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1, duration: 0.8 }}
            className="relative overflow-hidden rounded-[1.75rem] shadow-lift"
          >
            <motion.img
              src={heroImage}
              alt="Luxury gift hamper"
              width={1600}
              height={1200}
              whileHover={prefersReducedMotion ? { scale: 1 } : hoverZoom}
              style={{ y: parallaxY }}
              className="relative object-cover w-full aspect-[5/4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/10 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.24, duration: 0.7 }}
            style={{ y: badgeY }}
            className="absolute -bottom-6 -left-6 hidden md:block bg-cream border border-border rounded-2xl px-5 py-4 shadow-soft"
          >
            <div className="text-[10px] tracking-[0.25em] uppercase text-emerald-soft">
              Same-day
            </div>

            <div className="font-display text-lg text-emerald-deep">
              Udupi delivery
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
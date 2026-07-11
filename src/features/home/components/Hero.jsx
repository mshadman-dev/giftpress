import { motion, useReducedMotion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  buttonHover,
  revealMask,
} from "../../../animations";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, Star } from "lucide-react";
import { getWhatsAppLink } from "../../../data/site";
import heroImage from "../../../assets/hero-BWevJdbL.jpg";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const lineReveal = {
    hidden: { opacity: 0, y: 16 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.46,
        delay: 0.03 + index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const buttonReveal = {
    hidden: { opacity: 0, y: 10 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: 0.2 + index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <motion.section
      className="relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(212, 175, 55, 0.14), transparent 34%), radial-gradient(circle at 80% 30%, rgba(16, 121, 99, 0.14), transparent 40%)",
        }}
        aria-hidden="true"
      />

      <div className="container-lux pt-10 lg:pt-16 pb-20 lg:pb-28 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="gold-rule"></span>
            <span className="eyebrow">Premium Gifting · Udupi</span>
          </motion.div>

          <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] text-emerald-deep">
            <motion.span
              custom={0}
              initial="hidden"
              animate="visible"
              variants={lineReveal}
              className="block"
            >
              Every Gift
            </motion.span>
            <motion.span
              custom={1}
              initial="hidden"
              animate="visible"
              variants={lineReveal}
              className="mt-1 block"
            >
              <em className="not-italic text-gold">Tells</em> a Story.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed"
          >
            Beautifully crafted hampers, bouquets, personalized gifts and celebration boxes designed
            to make every occasion unforgettable.
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap gap-3">
            <motion.a
              custom={0}
              variants={buttonReveal}
              initial="hidden"
              animate="visible"
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              whileHover={prefersReducedMotion ? { scale: 1 } : buttonHover}
              whileTap={{ scale: 0.98 }}
              className="btn-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </motion.a>

            <motion.div
              custom={1}
              variants={buttonReveal}
              initial="hidden"
              animate="visible"
              whileHover={prefersReducedMotion ? { scale: 1 } : buttonHover}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/shop"
                className="btn-outline-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Explore Collection <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex items-center gap-5 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 6 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>

            <span>Loved by 2,000+ happy customers</span>
          </motion.div>
        </div>

        <motion.div
          className="relative"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1, duration: 0.75 }}
        >
          <div
            className="absolute -inset-6 rounded-[2rem] -rotate-2 blur-3xl bg-gold/20 opacity-40"
            aria-hidden="true"
          />

          <motion.div
            variants={revealMask}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[1.5rem] shadow-soft"
          >
            <motion.img
              src={heroImage}
              alt="Luxury gift hamper"
              width={1600}
              height={1200}
              whileHover={prefersReducedMotion ? { scale: 1 } : { scale: 1.005 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative object-cover w-full aspect-[5/4]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/10 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.28, duration: 0.7 }}
            className="absolute -bottom-5 -left-5 hidden md:block bg-cream/95 border border-border/80 rounded-[1.25rem] px-4 py-3.5 shadow-soft"
          >
            <div className="text-[10px] tracking-[0.25em] uppercase text-emerald-soft">
              Same-day
            </div>

            <div className="font-display text-lg text-emerald-deep">Udupi delivery</div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center text-[10px] uppercase tracking-[0.28em] text-emerald-soft/80">
        <span>Scroll</span>
        <div className="mt-2 h-8 w-px bg-emerald-soft/60" />
        <div className="mt-1 h-2 w-2 rounded-full bg-gold" />
      </div>
    </motion.section>
  );
}

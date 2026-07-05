import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, Star } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import heroImage from "../assets/hero-BWevJdbL.jpg";

export default function Hero() {
  return (
  <section className="relative overflow-hidden">
    <div className="container-lux pt-10 lg:pt-16 pb-20 lg:pb-28 grid lg:grid-cols-2 gap-12 items-center">

      {/* Left Content */}
      <motion.div
        className="max-w-xl"
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3">
          <span className="gold-rule"></span>
          <span className="eyebrow">Premium Gifting · Udupi</span>
        </div>

        <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl leading-[0.98] text-emerald-deep">
          Every Gift <em className="not-italic text-gold">Tells</em> a Story.
        </h1>

        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Beautifully crafted hampers, bouquets, personalized gifts and
          celebration boxes designed to make every occasion unforgettable.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-emerald"
          >
            <MessageCircle size={16} /> Order on WhatsApp
          </a>

          <Link to="/shop" className="btn-outline-emerald">
            Explore Collection <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1 text-gold">
            {Array.from({ length: 6 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>

          <span>Loved by 2,000+ happy customers</span>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="relative"
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div
          className="absolute -inset-6 bg-gold/10 rounded-[2rem] -rotate-2"
          aria-hidden="true"
        ></div>

        <img
          src={heroImage}
          alt="Luxury gift hamper"
          width={1600}
          height={1200}
          className="relative rounded-[1.75rem] shadow-lift object-cover w-full aspect-[5/4]"
        />

        <div className="absolute -bottom-6 -left-6 hidden md:block bg-cream border border-border rounded-2xl px-5 py-4 shadow-soft">
          <div className="text-[10px] tracking-[0.25em] uppercase text-emerald-soft">
            Same-day
          </div>

          <div className="font-display text-lg text-emerald-deep">
            Udupi delivery
          </div>
        </div>
      </motion.div>

    </div>
  </section>
);
}
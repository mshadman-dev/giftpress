import { motion } from "framer-motion";
import { Package, Heart, Sparkles, Truck, Building2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fadeUp, staggerContainer, staggerItem, hoverLift } from "../animations";

const SERVICES = [
  {
    icon: Package,
    title: "Premium Packaging",
    description: "Custom boxes, silk ribbons and hand-tied bows on every order.",
  },
  {
    icon: Heart,
    title: "Handcrafted with Love",
    description: "Each hamper is styled by hand in our Udupi studio.",
  },
  {
    icon: Sparkles,
    title: "Personalization Available",
    description: "Names, dates, photos, monograms — we make it yours.",
  },
  {
    icon: Truck,
    title: "Same Day Delivery",
    description: "Udupi city-wide, for orders placed before 1 PM.",
  },
  {
    icon: Building2,
    title: "Corporate Orders",
    description: "Bulk gifting with dedicated concierge and branded packaging.",
  },
];

export default function Services() {
  return (
    <section className="bg-cream-warm">
      <motion.div
        className="container-lux py-24"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
      >
        <SectionHeading
          eyebrow="Our Studio"
          title="Premium services, delivered with care"
        />

        <motion.div
          className="mt-14 grid md:grid-cols-3 lg:grid-cols-5 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
        >
          {SERVICES.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              whileHover={hoverLift}
              className="bg-card rounded-[1.35rem] p-6 border border-border/70 hover:border-gold/60 transition-colors shadow-soft"
            >
              <div className="w-11 h-11 rounded-full bg-emerald-deep text-cream flex items-center justify-center">
                <Icon size={18} />
              </div>
              <div className="mt-5 font-display text-lg text-emerald-deep">{title}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

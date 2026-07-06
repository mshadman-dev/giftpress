import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fadeUp, staggerContainer, staggerItem, hoverLift } from "../animations";

const TESTIMONIALS = [
  {
    quote:
      "The hamper arrived looking like it was styled for a magazine. My mother cried. Worth every rupee.",
    name: "Aisha R.",
    context: "Birthday Gift",
  },
  {
    quote:
      "We ordered 120 corporate hampers for our clients. Beautifully packaged, on time, and every client called to thank us.",
    name: "Rohit S.",
    context: "Head of Marketing",
  },
  {
    quote:
      "The most thoughtful anniversary gift I have ever given. The personalization felt so premium.",
    name: "Meera K.",
    context: "Anniversary",
  },
];

export default function Testimonials() {
  return (
    <motion.section
      className="container-lux py-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <SectionHeading eyebrow="Kind Words" title="What our customers say" />

      <motion.div
        className="mt-14 grid md:grid-cols-3 gap-6 md:gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.14 }}
      >
        {TESTIMONIALS.map((testimonial) => (
          <motion.figure
            key={testimonial.name}
            variants={staggerItem}
            whileHover={hoverLift}
            className="bg-card border border-border rounded-[1.35rem] p-8 shadow-soft"
          >
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <blockquote className="mt-5 font-display text-lg leading-snug text-emerald-deep">
              "{testimonial.quote}"
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <div className="font-medium text-charcoal">{testimonial.name}</div>
              <div className="text-muted-foreground">{testimonial.context}</div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </motion.section>
  );
}

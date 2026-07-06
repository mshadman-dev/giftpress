import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import { fadeUp, buttonHover } from "../animations";
import { useMagneticButton } from "../hooks/useMicroInteractions";

export default function CTASection() {
  const magnetic = useMagneticButton();

  return (
    <motion.section
      className="container-lux py-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-emerald-deep text-cream px-8 py-16 md:px-16 md:py-24 text-center shadow-lift">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--gold), transparent 40%), radial-gradient(circle at 80% 80%, var(--gold), transparent 40%)",
          }}
        ></div>
        <div className="relative max-w-2xl mx-auto">
          <div className="eyebrow !text-gold-soft">Ready when you are</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-cream">
            Let's craft your next unforgettable gift.
          </h2>
          <p className="mt-4 text-cream/75">
            Chat with us on WhatsApp — we'll help you choose, personalize and
            deliver.
          </p>
          <motion.a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            style={{ x: magnetic.x, y: magnetic.y, scale: magnetic.scale }}
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            onMouseMove={magnetic.onMove}
            onMouseLeave={magnetic.onLeave}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold text-charcoal px-7 py-3.5 font-medium hover:bg-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-deep"
          >
            <MessageCircle size={16} /> Order on WhatsApp
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
}

import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";

export default function CTASection() {
  return (
    <section className="container-lux py-24">
      <div className="relative overflow-hidden rounded-3xl bg-emerald-deep text-cream px-8 py-16 md:px-16 md:py-24 text-center">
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
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold text-charcoal px-7 py-3.5 font-medium hover:bg-cream transition-colors"
          >
            <MessageCircle size={16} /> Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

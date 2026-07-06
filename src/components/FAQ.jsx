import { MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { getWhatsAppLink } from "../data/site";

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our collection and tap the WhatsApp button on any product. We will confirm pricing, customization and delivery instantly on chat.",
  },
  {
    question: "Do you deliver across India?",
    answer:
      "Yes. Same-day delivery is available across Udupi, and we ship pan-India in 2–4 working days.",
  },
  {
    question: "Can I personalize the gift?",
    answer:
      "Almost everything can be personalized — names, photos, dates, monograms, ribbons and hamper contents. Just share your idea on WhatsApp.",
  },
  {
    question: "Do you handle corporate & bulk orders?",
    answer:
      "Absolutely. We work with brands and teams on custom hampers, branded packaging and coordinated delivery.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Because every gift is handcrafted and often personalized, we do not accept returns. However, if anything arrives damaged we will replace it.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-cream-warm">
      <div className="container-lux py-24 grid lg:grid-cols-[1fr_1.4fr] gap-14">
        <div>
          <SectionHeading align="left" eyebrow="Good to know" title="Frequently asked questions" />
          <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn-emerald mt-8">
            <MessageCircle size={16} /> Ask us on WhatsApp
          </a>
        </div>

        <div className="divide-y divide-border">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="cursor-pointer flex items-center justify-between gap-6 list-none rounded-xl px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream">
                <span className="font-display text-lg text-emerald-deep">{faq.question}</span>
                <span className="text-gold text-2xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

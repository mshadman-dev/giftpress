import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";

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
    <section className="container-lux py-24">
      <SectionHeading eyebrow="Kind Words" title="What our customers say" />

      <div className="mt-14 grid md:grid-cols-3 gap-6 md:gap-8">
        {TESTIMONIALS.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="bg-card border border-border rounded-2xl p-8"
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
          </figure>
        ))}
      </div>
    </section>
  );
}

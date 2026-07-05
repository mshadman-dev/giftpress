import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { occasionHighlights } from "../data/occasions";

export default function OccasionBanner() {
  return (
    <section className="bg-emerald-deep text-cream">
      <div className="container-lux py-20">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-end">
          <div>
            <div className="eyebrow !text-gold-soft">Shop by Occasion</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-cream">
              A gift for every moment worth remembering.
            </h2>
          </div>
          <p className="text-cream/75 text-lg leading-relaxed">
            Whether it's a milestone birthday, a first baby, an anniversary or a
            corporate celebration — we style each hamper to the story you want
            to tell.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {occasionHighlights.map((occasion) => (
            <Link
              key={occasion.title}
              to="/occasions"
              className="group border border-cream/15 rounded-2xl px-5 py-6 hover:border-gold hover:bg-cream/5 transition-colors"
            >
              <div className="font-display text-xl text-cream">{occasion.title}</div>
              <div className="mt-1 text-sm text-cream/60">{occasion.description}</div>
              <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-soft group-hover:gap-3 transition-all">
                Explore <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

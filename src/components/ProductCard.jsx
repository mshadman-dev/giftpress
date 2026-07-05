import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/site";

const BADGE_STYLES = {
  "Best Seller": "bg-emerald-deep text-cream",
  "New Arrival": "bg-gold text-charcoal",
  Premium: "bg-charcoal text-cream",
};

export default function ProductCard({ product }) {
  const { title, image, badge, description, price } = product;

  return (
    <article className="card-lux group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {badge && (
          <span
            className={`absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full ${
              BADGE_STYLES[badge] ?? "bg-emerald-deep text-cream"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl leading-snug">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-soft">
              From
            </div>
            <div className="font-display text-xl text-emerald-deep">₹{price}</div>
          </div>
          <a
            href={getWhatsAppLink(title)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-deep text-cream px-4 py-2.5 text-xs tracking-wide hover:bg-charcoal transition-colors"
          >
            <MessageCircle size={14} /> Order
          </a>
        </div>
      </div>
    </article>
  );
}

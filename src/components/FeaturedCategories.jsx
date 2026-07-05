import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { featuredCategories } from "../data/categories";

export default function FeaturedCategories() {
  return (
    <section className="container-lux py-24">
      <SectionHeading
        eyebrow="The Collection"
        title="Featured categories"
        description="From artisan hampers to personalized keepsakes — every piece is styled with intention."
      />

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
        {featuredCategories.map((category) => (
          <Link
            key={category.title}
            to="/shop"
            className="group card-lux relative aspect-[4/5] overflow-hidden"
          >
            <img
              src={category.image}
              alt={category.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-cream">
              <div className="font-display text-xl md:text-2xl">{category.title}</div>
              <div className="mt-1 text-xs md:text-sm text-cream/80 line-clamp-2">
                {category.description}
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-soft group-hover:gap-3 transition-all">
                Discover <ArrowRight size={14} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

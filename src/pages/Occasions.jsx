import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { occasionCards } from "../data/occasions";
import { products } from "../data/products";

export default function Occasions() {
  const popularPicks = products.slice(0, 6);

  return (
    <>
      <section className="container-lux pt-14 pb-16 text-center">
        <SectionHeading
          eyebrow="For every celebration"
          title="Shop by Occasion"
          description="Every moment deserves a gift styled with intention. Choose the occasion — we'll take it from there."
        />
      </section>

      <section className="container-lux pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {occasionCards.map((occasion) => (
            <Link
              key={occasion.title}
              to="/shop"
              className="card-lux group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={occasion.image}
                  alt={occasion.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="font-display text-2xl text-emerald-deep">
                  {occasion.title}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {occasion.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold group-hover:gap-3 transition-all">
                  Shop {occasion.title} <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-lux py-24">
        <SectionHeading eyebrow="Handpicked" title="Popular for these moments" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {popularPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

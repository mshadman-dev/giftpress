import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { products, shopCategories, shopOccasions } from "../data/products";

export default function Shop() {
  const [category, setCategory] = useState("All categories");
  const [occasion, setOccasion] = useState("All occasions");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All categories" || product.category === category;
      const matchesOccasion =
        occasion === "All occasions" || product.occasions.includes(occasion);
      return matchesCategory && matchesOccasion;
    });
  }, [category, occasion]);

  return (
    <>
      <section className="container-lux pt-14 pb-8 text-center">
        <SectionHeading
          eyebrow="The Collection"
          title="Shop the studio"
          description="Every gift is styled and packaged by hand in our Bengaluru studio. Filter by category or occasion."
        />
      </section>

      <section className="container-lux">
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 flex-wrap">
            <FilterButton
              active={category === "All categories"}
              onClick={() => setCategory("All categories")}
              variant="emerald"
            >
              All categories
            </FilterButton>
            {shopCategories.map((cat) => (
              <FilterButton
                key={cat}
                active={category === cat}
                onClick={() => setCategory(cat)}
                variant="emerald"
              >
                {cat}
              </FilterButton>
            ))}
          </div>

          <div className="flex gap-2 flex-wrap">
            <FilterButton
              active={occasion === "All occasions"}
              onClick={() => setOccasion("All occasions")}
              variant="gold"
            >
              All occasions
            </FilterButton>
            {shopOccasions.map((occ) => (
              <FilterButton
                key={occ}
                active={occasion === occ}
                onClick={() => setOccasion(occ)}
                variant="gold"
              >
                {occ}
              </FilterButton>
            ))}
          </div>
        </div>
      </section>

      <section className="container-lux py-12">
        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-12">
            No products match that combination yet — try a different filter.
          </p>
        )}
      </section>
    </>
  );
}

function FilterButton({ active, onClick, variant, children }) {
  const activeClasses =
    variant === "emerald"
      ? "bg-emerald-deep text-cream border-emerald-deep"
      : "bg-emerald-deep text-cream border-emerald-deep";
  const inactiveClasses =
    variant === "emerald"
      ? "bg-transparent border-border text-charcoal hover:border-emerald-deep"
      : "bg-cream border-border text-charcoal hover:border-gold";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-xs md:text-sm border transition-colors ${
        active ? activeClasses : inactiveClasses
      }`}
    >
      {children}
    </button>
  );
}

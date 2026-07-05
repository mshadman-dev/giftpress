const STATS = [
  { value: "2,000+", label: "Gifts delivered" },
  { value: "50+", label: "Corporate clients" },
  { value: "4.9★", label: "Average rating" },
  { value: "9", label: "Years crafting joy" },
];

export default function StatsBar() {
  return (
    <section className="border-y border-border bg-cream-warm">
      <div className="container-lux py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className="font-display text-3xl md:text-4xl text-emerald-deep">
              {stat.value}
            </div>
            <div className="mt-1 text-xs md:text-sm tracking-[0.15em] uppercase text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

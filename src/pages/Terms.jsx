import SectionHeading from "../components/SectionHeading";

export default function Terms() {
  return (
    <section className="container-lux pt-14 pb-24 max-w-3xl">
      <SectionHeading align="left" eyebrow="Legal" title="Terms of Service" />

      <div className="mt-10 space-y-6 text-muted-foreground leading-relaxed">
        <p>
          By placing an order with The Gift Press you agree to the terms
          below. Please read them carefully.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Orders &amp; pricing</h3>
        <p>
          Prices shown on this website are indicative starting prices. Final
          pricing depends on customization, seasonal availability and
          delivery location and will be confirmed on WhatsApp before your
          order is booked.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Personalization</h3>
        <p>
          Personalized items (photos, names, engraving) require confirmed
          content and spelling before production. Once approved, personalized
          items cannot be returned or refunded.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Delivery</h3>
        <p>
          Same-day delivery is available across Bengaluru for orders
          confirmed before 1 PM. Pan-India delivery is completed in 2–4
          working days. Delivery timelines depend on courier partners and
          cannot always be guaranteed.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Fresh flowers</h3>
        <p>
          Fresh flowers are seasonal. If a specific flower is unavailable we
          will substitute it with a similar bloom of equivalent value and
          share a preview before dispatch.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Damaged items</h3>
        <p>
          If your gift arrives damaged, message us on WhatsApp within 24
          hours with photos and we will replace the item at no extra cost.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Cancellations</h3>
        <p>
          Orders can be cancelled free of cost up to 24 hours before the
          scheduled delivery. Cancellations closer to delivery may be
          partially refunded depending on production stage.
        </p>
      </div>
    </section>
  );
}

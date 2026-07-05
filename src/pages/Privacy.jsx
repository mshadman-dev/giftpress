import SectionHeading from "../components/SectionHeading";

export default function Privacy() {
  return (
    <section className="container-lux pt-14 pb-24 max-w-3xl">
      <SectionHeading align="left" eyebrow="Legal" title="Privacy Policy" />

      <div className="mt-10 prose prose-neutral max-w-none space-y-6 text-muted-foreground leading-relaxed">
        <p>
          This page is maintained by The Gift Press to explain how we handle
          information shared with us when you enquire about or place a
          gifting order.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Information we collect</h3>
        <p>
          When you contact us on WhatsApp, Instagram or by phone, we receive
          your name, phone number, delivery address, order details and any
          personalization content (names, photos, dates) you choose to share.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">How we use it</h3>
        <p>
          We use this information only to prepare and deliver your order, to
          communicate about your enquiry, and to keep a simple record of past
          orders for reference.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Sharing</h3>
        <p>
          We share the minimum necessary details with our delivery partners so
          your gift reaches the recipient. We do not sell your data to third
          parties.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Retention</h3>
        <p>
          We retain order records for as long as needed to service repeat
          orders and comply with applicable law. You can ask us to delete
          your details at any time by messaging us on WhatsApp.
        </p>

        <h3 className="font-display text-xl text-emerald-deep">Contact</h3>
        <p>For any privacy question, WhatsApp us at +91 86189 12229.</p>
      </div>
    </section>
  );
}

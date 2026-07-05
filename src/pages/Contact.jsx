import { MessageCircle, MapPin, Phone } from "lucide-react";
import InstagramIcon from "../components/icons/InstagramIcon";
import SectionHeading from "../components/SectionHeading";
import { getWhatsAppLink, PHONE_DISPLAY, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "../data/site";

export default function Contact() {
  return (
    <section className="container-lux pt-14 pb-24">
      <div className="text-center">
        <SectionHeading
          eyebrow="Let's chat"
          title="We'd love to gift with you"
          description="Message us on WhatsApp for the fastest response — we usually reply within minutes."
        />
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-5">
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="card-lux p-8 group"
        >
          <div className="w-12 h-12 rounded-full bg-whatsapp/15 text-whatsapp flex items-center justify-center">
            <MessageCircle size={20} />
          </div>
          <div className="mt-5 font-display text-xl text-emerald-deep">WhatsApp</div>
          <div className="mt-1 text-muted-foreground">{PHONE_DISPLAY}</div>
          <div className="mt-4 text-xs uppercase tracking-[0.2em] text-gold group-hover:text-emerald-deep transition">
            Open chat →
          </div>
        </a>

        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="card-lux p-8 group">
          <div className="w-12 h-12 rounded-full bg-gold/15 text-emerald-deep flex items-center justify-center">
            <InstagramIcon size={20} />
          </div>
          <div className="mt-5 font-display text-xl text-emerald-deep">Instagram</div>
          <div className="mt-1 text-muted-foreground">@{INSTAGRAM_HANDLE}</div>
          <div className="mt-4 text-xs uppercase tracking-[0.2em] text-gold group-hover:text-emerald-deep transition">
            Follow →
          </div>
        </a>

        <div className="card-lux p-8">
          <div className="w-12 h-12 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center">
            <MapPin size={20} />
          </div>
          <div className="mt-5 font-display text-xl text-emerald-deep">Studio</div>
          <div className="mt-1 text-muted-foreground">
            Bengaluru, Karnataka, India
            <br />
            By appointment
          </div>
        </div>
      </div>

      <div className="mt-14 rounded-3xl bg-cream-warm border border-border p-10 md:p-14 text-center">
        <div className="eyebrow">Enquiry</div>
        <h2 className="mt-4 font-display text-3xl md:text-4xl text-emerald-deep max-w-2xl mx-auto">
          Ready to plan your next gift?
        </h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Tell us the occasion, the recipient and a delivery date — we'll
          suggest ideas within your budget.
        </p>
        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn-emerald">
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
          <a href="tel:+918618912229" className="btn-outline-emerald">
            <Phone size={16} /> Call us
          </a>
        </div>
      </div>
    </section>
  );
}

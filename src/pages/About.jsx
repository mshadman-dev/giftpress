import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import { getWhatsAppLink } from "../data/site";
import heroImage from "../assets/hero-BWevJdbL.jpg";

const FACTS = [
  { label: "Founded by", value: "Munir MK" },
  { label: "Located", value: "Bengaluru, IN" },
  { label: "Gifts delivered", value: "2,000+" },
  { label: "Rating", value: "4.9 / 5" },
];

const VALUES = [
  {
    title: "Crafted",
    description: "Every gift is styled by hand — no mass-production, ever.",
  },
  {
    title: "Considered",
    description: "From ribbon to note, every detail is chosen with intention.",
  },
  {
    title: "Cared for",
    description: "Same-day city delivery and a concierge who actually replies.",
  },
];

export default function About() {
  return (
    <>
      <section className="container-lux pt-14 pb-16 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Our Story"
            title="A studio built on the belief that gifts should feel like memories."
          />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            The Gift Press is a premium gifting studio in Bengaluru. We
            specialize in handcrafted hampers, flowers, personalized gifts,
            celebration boxes and premium gifting experiences.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every gift is thoughtfully designed to create unforgettable
            memories — from the choice of ribbon to the note tucked inside. We
            believe the moment a box is opened should feel as considered as
            the person receiving it.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {FACTS.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[10px] uppercase tracking-[0.25em] text-emerald-soft">
                  {fact.label}
                </div>
                <div className="mt-1 font-display text-lg text-emerald-deep">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-3">
            <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn-emerald">
              <MessageCircle size={16} /> Say hello
            </a>
            <Link to="/shop" className="btn-outline-emerald">
              Shop the studio
            </Link>
          </div>
        </div>

        <img
          src={heroImage}
          alt="The Gift Press signature hamper"
          width={1600}
          height={1200}
          loading="lazy"
          className="rounded-3xl shadow-lift w-full aspect-[5/4] object-cover"
        />
      </section>

      <section className="bg-emerald-deep text-cream">
        <div className="container-lux py-24 grid md:grid-cols-3 gap-10 text-center">
          {VALUES.map((value) => (
            <div key={value.title}>
              <div className="font-display text-3xl text-cream">{value.title}</div>
              <p className="mt-3 text-cream/75">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

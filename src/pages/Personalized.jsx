import { MessageCircle, Type, Image as ImageIcon, Palette, Sparkles } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { getWhatsAppLink } from "../data/site";
import { products } from "../data/products";
import personalizedImage from "../assets/cat-personalized-6Jm9GyvL.jpg";

const PERSONALIZATION_OPTIONS = [
  {
    icon: Type,
    title: "Names & monograms",
    description: "Elegant script or clean sans on any product.",
  },
  {
    icon: ImageIcon,
    title: "Photo printing",
    description: "High-resolution photo printing on mugs, frames and cushions.",
  },
  {
    icon: Palette,
    title: "Colour & finish",
    description: "Choose from our signature palette or bring your own.",
  },
  {
    icon: Sparkles,
    title: "Special messages",
    description: "Hand-written notes and engraved dates or lyrics.",
  },
];

const PRODUCT_TAGS = [
  "Personalized Mugs",
  "Photo Frames",
  "LED Name Lamps",
  "Wallets",
  "Keychains",
  "Name Boards",
];

export default function Personalized() {
  const popularPicks = products.filter((p) =>
    ["warm-glow-name-lamp", "memory-photo-frame-set"].includes(p.id)
  );

  return (
    <>
      <section className="container-lux pt-14 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow="One of a kind"
            title="Personalized to feel entirely theirs."
            description="Names, dates, photos, monograms — we handcraft each keepsake to make it unmistakably personal."
          />
          <a
            href={getWhatsAppLink("Personalized gift enquiry")}
            target="_blank"
            rel="noreferrer"
            className="btn-emerald mt-8"
          >
            <MessageCircle size={16} /> Start personalizing
          </a>
        </div>
        <img
          src={personalizedImage}
          alt="Personalized keepsakes on a warm cream backdrop"
          loading="lazy"
          className="rounded-3xl shadow-lift w-full aspect-[4/3] object-cover"
        />
      </section>

      <section className="bg-cream-warm">
        <div className="container-lux py-20">
          <SectionHeading eyebrow="What we personalize" title="Made yours, in every detail" />

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PERSONALIZATION_OPTIONS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-card rounded-2xl p-6 border border-border">
                <div className="w-11 h-11 rounded-full bg-gold/20 text-emerald-deep flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <div className="mt-5 font-display text-lg text-emerald-deep">{title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-2 justify-center">
            {PRODUCT_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-emerald-deep/20 text-emerald-deep px-4 py-2 text-sm bg-cream"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-lux py-24">
        <SectionHeading eyebrow="From the studio" title="Popular personalized picks" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {popularPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

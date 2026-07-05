import InstagramIcon from "./icons/InstagramIcon";
import SectionHeading from "./SectionHeading";
import { instagramFeed } from "../data/categories";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from "../data/site";

export default function InstagramFeed() {
  return (
    <section className="container-lux pb-24">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <SectionHeading
          align="left"
          eyebrow="From The Studio"
          title={`Follow @${INSTAGRAM_HANDLE}`}
        />
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-emerald-deep hover:text-gold"
        >
          <InstagramIcon size={16} /> Open Instagram
        </a>
      </div>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
        {instagramFeed.map((item, index) => (
          <a
            key={index}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative aspect-square overflow-hidden rounded-lg"
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-emerald-deep/0 group-hover:bg-emerald-deep/60 transition-colors flex items-center justify-center">
              <InstagramIcon
                size={20}
                className="text-cream opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

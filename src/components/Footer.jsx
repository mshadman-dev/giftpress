import { Link } from "react-router-dom";
import { MessageCircle, MapPin } from "lucide-react";
import InstagramIcon from "./icons/InstagramIcon";
import { getWhatsAppLink, PHONE_DISPLAY, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-emerald-deep text-cream">
      <div className="container-lux py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2 max-w-md">
          <div className="font-display text-2xl">The Gift Press</div>
          <p className="mt-3 text-cream/70 leading-relaxed">
            Crafting memories with love — a premium gifting studio in Udupi,
            handcrafting hampers, bouquets and personalized keepsakes for every
            occasion.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm hover:bg-cream hover:text-emerald-deep transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-deep"
            >
              <MessageCircle size={16} /> {PHONE_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm hover:bg-cream hover:text-emerald-deep transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-deep"
            >
              <InstagramIcon size={16} /> @{INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold-soft mb-4">
            Explore
          </div>
          <ul className="space-y-2 text-cream/80 text-sm">
            <li>
              <Link to="/shop" className="hover:text-gold-soft">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/occasions" className="hover:text-gold-soft">
                Occasions
              </Link>
            </li>
            <li>
              <Link to="/personalized" className="hover:text-gold-soft">
                Personalized
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gold-soft">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold-soft">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold-soft mb-4">
            Studio
          </div>
          <p className="text-sm text-cream/80 flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span>
              Udupi, Karnataka, India
              <br />
              By appointment
            </span>
          </p>
          <ul className="mt-6 space-y-2 text-cream/80 text-sm">
            <li>
              <Link to="/privacy" className="hover:text-gold-soft">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-gold-soft">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-lux py-6 flex flex-col sm:flex-row gap-2 justify-between text-xs text-cream/60">
          <div>© {year} The Gift Press. All rights reserved.</div>
          <div>Handcrafted in Udupi with love.</div>
        </div>
      </div>
    </footer>
  );
}

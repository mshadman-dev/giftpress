import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { getWhatsAppLink } from "../data/site";
import { fadeUp, mobileMenu, buttonHover } from "../animations";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/occasions", label: "Occasions" },
  { to: "/personalized", label: "Personalized" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function navLinkClass({ isActive }) {
  return [
    "text-sm text-charcoal/80 hover:text-emerald-deep transition-colors relative",
    "after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left",
    "after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100",
    isActive ? "text-emerald-deep after:scale-x-100" : "",
  ].join(" ");
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-40 backdrop-blur-md bg-[color-mix(in_oklab,var(--cream)_85%,transparent)] border-b border-border/60"
    >
      <div className="container-lux flex items-center justify-between h-20">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-emerald-deep">
            The Gift Press
          </span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-emerald-soft">
            Udupi
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            className="hidden sm:inline-flex btn-emerald text-sm !py-2.5 !px-5"
          >
            Order on WhatsApp
          </motion.a>
          <motion.button
            aria-label="Menu"
            onClick={() => setMenuOpen((open) => !open)}
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            className="lg:hidden p-2 rounded-full hover:bg-muted"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            key="mobile-nav"
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden container-lux pb-6 flex flex-col gap-4 border-t border-border/60 pt-4"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
            <motion.a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              whileHover={buttonHover}
              whileTap={{ scale: 0.98 }}
              className="btn-emerald text-sm !py-2.5 !px-5 w-fit"
            >
              Order on WhatsApp
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

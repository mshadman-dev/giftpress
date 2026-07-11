import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { NavLink, Link, useLocation } from "react-router-dom";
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

function navLinkClass({ isActive, isMobile = false }) {
  return [
    isMobile
      ? "text-[1.05rem] font-medium tracking-[0.24em] text-charcoal/80 transition-colors"
      : "relative text-[0.72rem] font-medium uppercase tracking-[0.28em] text-charcoal/75 transition-colors",
    "hover:text-emerald-deep",
    isMobile
      ? ""
      : "after:absolute after:left-1/2 after:-bottom-1.5 after:h-[1px] after:w-0 after:-translate-x-1/2 after:bg-emerald-deep after:transition-all after:duration-300",
    isActive
      ? isMobile
        ? "text-emerald-deep"
        : "text-emerald-deep after:w-full"
      : isMobile
        ? ""
        : "hover:after:w-full",
  ].join(" ");
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);
  const linkRefs = useRef([]);
  const { scrollY } = useScroll();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const activeIndex = NAV_LINKS.findIndex((link) => {
    if (link.to === "/") return location.pathname === "/";
    return location.pathname.startsWith(link.to);
  });

  useLayoutEffect(() => {
    const activeLink = linkRefs.current[activeIndex];
    if (!activeLink) return;

    const container = activeLink.parentElement;
    const containerRect = container.getBoundingClientRect();
    const rect = activeLink.getBoundingClientRect();
    setIndicator({ left: rect.left - containerRect.left, width: rect.width });
  }, [activeIndex, menuOpen, location.pathname]);

  useEffect(() => {
    const updateIndicator = () => {
      const activeLink = linkRefs.current[activeIndex];
      if (!activeLink) return;

      const container = activeLink.parentElement;
      const containerRect = container.getBoundingClientRect();
      const rect = activeLink.getBoundingClientRect();
      setIndicator({ left: rect.left - containerRect.left, width: rect.width });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIndex]);

  const headerHeight = useTransform(scrollY, [0, 60], prefersReducedMotion ? [82, 82] : [82, 74]);
  const headerBlur = useTransform(scrollY, [0, 60], prefersReducedMotion ? [8, 8] : [8, 16]);
  const logoOpacity = useTransform(scrollY, [0, 40], prefersReducedMotion ? [1, 1] : [1, 0.96]);
  const isNavElevated = scrolled || menuOpen;

  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-50 border-b border-transparent transition-all duration-300"
      style={{
        backgroundColor: isNavElevated ? "rgba(247, 242, 232, 0.96)" : "rgba(255, 255, 255, 0)",
        borderColor: isNavElevated ? "rgba(105, 121, 110, 0.18)" : "rgba(255, 255, 255, 0)",
        boxShadow: isNavElevated ? "0 12px 40px rgba(24, 44, 36, 0.08)" : "none",
        backdropFilter: headerBlur,
        WebkitBackdropFilter: headerBlur,
      }}
    >
      <div
        className="container-lux flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        style={{ minHeight: headerHeight }}
      >
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
          style={{ opacity: logoOpacity }}
        >
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-display text-[1.35rem] sm:text-[1.55rem] tracking-[0.2em] text-emerald-deep">
              The Gift Press
            </span>
            <span className="mt-1 text-[0.6rem] uppercase tracking-[0.38em] text-emerald-soft">
              Udupi • Gifting
            </span>
          </Link>
        </motion.div>

        <nav className="hidden lg:flex items-center gap-8 relative">
          <motion.span
            className="absolute bottom-[-6px] h-[2px] rounded-full bg-gold"
            animate={{ left: indicator.left, width: indicator.width }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
          />
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              ref={(element) => {
                linkRefs.current[index] = element;
              }}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => navLinkClass({ isActive, isMobile: false })}
            >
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
            className="hidden sm:inline-flex items-center rounded-full border border-emerald-deep/15 bg-white/70 px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-emerald-deep shadow-[0_10px_24px_rgba(24,44,36,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/25 hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Order on WhatsApp
          </motion.a>
          <motion.button
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            className="lg:hidden rounded-full border border-emerald-deep/15 bg-white/70 p-2.5 text-emerald-deep shadow-[0_10px_24px_rgba(24,44,36,0.06)] backdrop-blur-sm transition-all duration-300"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="fixed inset-0 z-40 bg-[rgba(18,24,20,0.45)] backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              key="mobile-nav"
              variants={mobileMenu}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-50 flex flex-col bg-cream/95 px-6 py-6 sm:px-8"
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex flex-col leading-none"
                >
                  <span className="font-display text-[1.2rem] tracking-[0.2em] text-emerald-deep">
                    The Gift Press
                  </span>
                  <span className="mt-1 text-[0.58rem] uppercase tracking-[0.38em] text-emerald-soft">
                    Udupi • Gifting
                  </span>
                </Link>
                <motion.button
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  whileHover={buttonHover}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-emerald-deep/15 bg-white/70 p-2.5 text-emerald-deep shadow-[0_10px_24px_rgba(24,44,36,0.06)]"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="mt-16 flex flex-1 flex-col justify-center gap-5">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) => navLinkClass({ isActive, isMobile: true })}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                whileHover={buttonHover}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-fit items-center rounded-full border border-emerald-deep/15 bg-emerald-deep px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-cream shadow-[0_10px_24px_rgba(24,44,36,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Order on WhatsApp
              </motion.a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

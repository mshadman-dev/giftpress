import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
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
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);
  const linkRefs = useRef([]);
  const { scrollY } = useScroll();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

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

  const headerHeight = useTransform(scrollY, [0, 60], prefersReducedMotion ? [80, 80] : [80, 74]);
  const headerBlur = useTransform(scrollY, [0, 60], prefersReducedMotion ? [10, 10] : [10, 16]);
  const logoOpacity = useTransform(scrollY, [0, 40], prefersReducedMotion ? [1, 1] : [1, 0.96]);

  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-40 border-b border-border/60 bg-[color-mix(in_oklab,var(--cream)_85%,transparent)]"
      style={{
        backdropFilter: headerBlur,
        WebkitBackdropFilter: headerBlur,
      }}
    >
      <div className="container-lux flex items-center justify-between" style={{ minHeight: headerHeight }}>
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
          style={{ opacity: logoOpacity }}
        >
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl tracking-tight text-emerald-deep">
              The Gift Press
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-emerald-soft">
              Udupi
            </span>
          </Link>
        </motion.div>

        <nav className="hidden lg:flex items-center gap-9 relative">
          <motion.span
            className="absolute bottom-[-6px] h-[2px] rounded-full bg-gold"
            animate={{ left: indicator.left, width: indicator.width }}
            transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          />
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              ref={(element) => {
                linkRefs.current[index] = element;
              }}
              to={link.to}
              end={link.to === "/"}
              className={navLinkClass}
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
            className="hidden sm:inline-flex btn-emerald text-sm !py-2.5 !px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Order on WhatsApp
          </motion.a>
          <motion.button
            aria-label="Menu"
            onClick={() => setMenuOpen((open) => !open)}
            whileHover={buttonHover}
            whileTap={{ scale: 0.98 }}
            className={`lg:hidden p-2 rounded-full transition-colors ${scrolled ? "hover:bg-muted/80" : "hover:bg-muted"}`}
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
            {NAV_LINKS.map((link, index) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={navLinkClass}
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              whileHover={buttonHover}
              whileTap={{ scale: 0.98 }}
              className="btn-emerald text-sm !py-2.5 !px-5 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Order on WhatsApp
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

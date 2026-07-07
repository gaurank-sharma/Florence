import React, { useState, useEffect } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import site from "../data/site";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function LogoMark({ scrolled }) {
  const [ok, setOk] = useState(true);
  if (ok) {
    return (
      <img
        src={site.logo}
        alt="Florence Interior Designing"
        onError={() => setOk(false)}
        className={`w-auto object-contain transition-all duration-500 ${
          scrolled ? "h-12 md:h-14" : "h-14 md:h-[68px]"
        }`}
      />
    );
  }
  // Fallback wordmark (shows if the logo image is missing)
  return (
    <span className="flex flex-col items-start leading-none">
      <span className="font-display text-xl tracking-[0.3em] text-ink md:text-2xl">FLORENCE</span>
      <span className="mt-1 flex items-center gap-2">
        <span className="h-px w-3 bg-gold/70" />
        <span className="font-body text-[8px] tracking-[0.38em] text-taupe md:text-[9px]">
          INTERIOR DESIGNING
        </span>
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-500 ${
        scrolled
          ? "border-ink/10 bg-cream py-2 shadow-[0_2px_20px_rgba(16,15,13,0.10)]"
          : "border-ink/5 bg-cream py-3"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 md:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center" aria-label="Florence home">
          <LogoMark scrolled={scrolled} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`font-body text-[13px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  active ? "text-gold" : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="border border-ink/25 px-5 py-2 font-body text-[11px] uppercase tracking-[0.25em] text-ink transition-all duration-300 hover:bg-ink hover:text-cream"
          >
            Enquire
          </Link>
        </nav>

        {/* Mobile burger */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Bars3Icon className="h-7 w-7 text-ink" />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-7 bg-ink"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-5 top-6"
              aria-label="Close menu"
            >
              <XMarkIcon className="h-9 w-9 text-cream" />
            </button>

            <span className="font-display text-3xl tracking-[0.3em] text-cream">FLORENCE</span>
            <span className="mt-[-8px] font-body text-[10px] tracking-[0.4em] text-goldsoft">
              INTERIOR DESIGNING
            </span>
            <span className="fl-hairline my-2 w-24" />

            {NAV.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i + 0.08 }}
              >
                <Link
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="font-heading text-4xl text-cream/90 hover:text-gold"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <a
              href={site.phoneHref}
              className="mt-4 font-body text-sm tracking-[0.2em] text-gold"
            >
              {site.phoneDisplay}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

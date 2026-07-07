import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import site from "../data/site";

const Footer = () => {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex flex-col items-start leading-none">
              <span className="font-display text-3xl tracking-[0.3em] text-cream">FLORENCE</span>
              <span className="mt-2 flex items-center gap-2">
                <span className="h-px w-4 bg-gold/70" />
                <span className="font-body text-[10px] tracking-[0.4em] text-goldsoft/80">
                  INTERIOR DESIGNING
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-cream/55">
              A Gurugram-based interior design studio crafting timeless residential,
              hospitality and commercial spaces — designed and executed in-house.
            </p>
            <div className="mt-7 flex items-center gap-5 text-cream/60">
              {[FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF].map((Icon, i) => (
                <a key={i} href="#" className="text-lg transition-colors hover:text-gold" aria-label="social">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <p className="fl-eyebrow text-[10px] text-gold">Explore</p>
            <ul className="mt-5 space-y-3 font-body text-sm text-cream/70">
              <li><Link to="/" className="hover:text-gold">Home</Link></li>
              <li><Link to="/work" className="hover:text-gold">Work</Link></li>
              <li><Link to="/services" className="hover:text-gold">Services</Link></li>
              <li><Link to="/about" className="hover:text-gold">About</Link></li>
              <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="fl-eyebrow text-[10px] text-gold">Get in touch</p>
            <ul className="mt-5 space-y-3 font-body text-sm text-cream/70">
              <li className="leading-relaxed text-cream/60">{site.addressOneLine}</li>
              <li><a href={site.phoneHref} className="hover:text-gold">{site.phoneDisplay}</a></li>
              <li><a href={`mailto:${site.email}`} className="break-all hover:text-gold">{site.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 md:flex-row">
          <p className="font-body text-xs tracking-[0.15em] text-cream/40">
            © {new Date().getFullYear()} FLORENCE INTERIOR DESIGNING. ALL RIGHTS RESERVED.
          </p>
          <p className="font-body text-xs tracking-[0.15em] text-cream/40">
            Timeless interiors, crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

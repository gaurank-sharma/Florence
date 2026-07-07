import React from "react";
import { useNavigate } from "react-router-dom";
import { FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import site from "../data/site";

export default function HomeContact() {
  const navigate = useNavigate();

  return (
    <section className="bg-cream">
      {/* CTA */}
      <div className="border-b border-ink/10 py-24 md:py-32">
        <div className="mx-auto max-w-[1100px] px-6 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-taupe">Start a project</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-heading text-5xl font-light leading-[1.05] text-ink md:text-7xl">
            Let’s design something timeless together
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-[15px] leading-relaxed text-ink/65">
            Book a consultation with the Florence studio. We’ll talk through your space,
            your budget and the atmosphere you want to live in.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => navigate("/contact")}
              className="bg-ink px-9 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-cream transition-colors duration-500 hover:bg-gold hover:text-ink"
            >
              Book a consultation
            </button>
            <a
              href={site.phoneHref}
              className="border border-ink/25 px-9 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-ink transition-colors hover:border-gold hover:text-gold"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Details + map */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-10 px-6 py-16 md:px-16">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="fl-eyebrow text-[11px] text-taupe">Visit the studio</span>
            </div>
            <p className="font-heading text-2xl font-light leading-snug text-ink md:text-3xl">
              {site.addressLines.map((l, i) => (
                <span key={i} className="block">{l}</span>
              ))}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="fl-eyebrow text-[10px] text-taupe">Phone</p>
              <a href={site.phoneHref} className="mt-2 block font-body text-lg text-ink hover:text-gold">
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="fl-eyebrow text-[10px] text-taupe">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 block break-all font-body text-lg text-ink hover:text-gold">
                {site.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-5 text-ink/55">
            {[FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF].map((Icon, i) => (
              <a key={i} href="#" className="text-lg transition-colors hover:text-gold" aria-label="social">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="min-h-[340px] w-full grayscale lg:min-h-full">
          <iframe
            title="Florence studio location"
            className="h-full min-h-[340px] w-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
          />
        </div>
      </div>
    </section>
  );
}

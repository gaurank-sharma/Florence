import React, { useState } from "react";
import { FaInstagram, FaPinterestP, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import site from "../data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submitWhatsApp = (e) => {
    e.preventDefault();
    const text = `Hello Florence, I'd like to discuss a project.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0A%0A${form.message}`;
    window.open(`${site.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div className="bg-cream">
      {/* Hero band */}
      <section className="px-6 pt-32 pb-12 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-taupe">Contact</span>
          </div>
          <h1 className="font-heading text-5xl font-light leading-[0.95] text-ink md:text-7xl">
            Let’s design something<br />timeless together
          </h1>
          <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-ink/60">
            Tell us about your space, your budget and the atmosphere you want to live in.
            We’ll take it from there.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-2">
          {/* Details */}
          <div className="space-y-10">
            <div>
              <p className="fl-eyebrow text-[10px] text-taupe">Studio</p>
              <p className="mt-3 font-heading text-2xl font-light leading-snug text-ink">
                {site.addressLines.map((l, i) => (
                  <span key={i} className="block">{l}</span>
                ))}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="fl-eyebrow text-[10px] text-taupe">Phone</p>
                <a href={site.phoneHref} className="mt-3 block font-body text-lg text-ink hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="fl-eyebrow text-[10px] text-taupe">Email</p>
                <a href={`mailto:${site.email}`} className="mt-3 block font-body text-lg text-ink hover:text-gold">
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

            {/* Map */}
            <div className="min-h-[300px] w-full overflow-hidden grayscale">
              <iframe
                title="Florence studio location"
                className="h-[300px] w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-ink p-7 md:p-10">
            <h2 className="font-heading text-3xl font-light text-cream">Send an enquiry</h2>
            <form onSubmit={submitWhatsApp} className="mt-8 space-y-6">
              <Field label="Your name" value={form.name} onChange={update("name")} required />
              <Field label="Phone number" value={form.phone} onChange={update("phone")} type="tel" required />
              <Field label="Email address" value={form.email} onChange={update("email")} type="email" />
              <div>
                <label className="fl-eyebrow text-[10px] text-cream/50">Tell us about your project</label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={4}
                  className="mt-2 w-full resize-none border-b border-cream/25 bg-transparent py-2 font-body text-cream placeholder-cream/30 outline-none focus:border-gold"
                  placeholder="Space, style, timeline…"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-gold py-4 font-body text-[12px] uppercase tracking-[0.3em] text-ink transition-colors hover:bg-goldsoft"
              >
                <FaWhatsapp className="text-base" />
                Send via WhatsApp
              </button>
              <p className="text-center font-body text-[11px] text-cream/40">
                or call us directly at{" "}
                <a href={site.phoneHref} className="text-gold">{site.phoneDisplay}</a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }) {
  return (
    <div>
      <label className="fl-eyebrow text-[10px] text-cream/50">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-2 w-full border-b border-cream/25 bg-transparent py-2 font-body text-cream placeholder-cream/30 outline-none focus:border-gold"
      />
    </div>
  );
}

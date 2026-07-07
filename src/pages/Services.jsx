import React from "react";
import { Link } from "react-router-dom";
import site from "../data/site";

const SERVICES = [
  {
    title: "Residential Interiors",
    img: "/florence/f6.jpg",
    desc: "Full-home design — living rooms, bedrooms, kitchens and baths — tailored to how you live, from concept to styled handover.",
  },
  {
    title: "Commercial & Hospitality",
    img: "/florence/f7.jpg",
    desc: "Banquet halls, hotels, restaurants and offices designed to be felt and remembered, and built to perform every day.",
  },
  {
    title: "Modular Kitchens & Wardrobes",
    img: "/florence/f9.jpg",
    desc: "Bespoke modular solutions with premium finishes and hardware, engineered for the way you actually use the space.",
  },
  {
    title: "Architecture & Turnkey Build",
    img: "/florence/f8.jpg",
    desc: "Ground-up architecture and complete turnkey execution — one accountable team from drawings to keys.",
  },
  {
    title: "Banquet & Event Spaces",
    img: "/florence/f3.jpg",
    desc: "Grand, celebration-ready venues — ceilings, lighting, seating and finishes composed for atmosphere.",
  },
  {
    title: "Project Management",
    img: "/florence/f11.jpg",
    desc: "Procurement, vendor coordination and on-site supervision, so every detail is delivered on time and to spec.",
  },
];

const STEPS = [
  { n: "01", t: "Consultation", d: "We understand your style, needs and budget." },
  { n: "02", t: "Concept", d: "Mood, layouts and material palettes take shape." },
  { n: "03", t: "Design", d: "Detailed drawings, 3D views and selections." },
  { n: "04", t: "Execution", d: "We manage the build to the last detail." },
  { n: "05", t: "Handover", d: "A finished, styled space, ready to enjoy." },
];

export default function Services() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative flex h-[60vh] items-end overflow-hidden md:h-[70vh]">
        <img src="/florence/f9.jpg" alt="Florence interiors" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 md:px-12">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-gold">Services</span>
          </div>
          <h1 className="font-heading text-5xl font-light leading-[0.95] text-cream md:text-7xl">
            Where creativity<br />meets functionality
          </h1>
        </div>
      </section>

      {/* Services grid */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="group relative aspect-[4/3] overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-heading text-2xl font-light text-cream md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-h-0 overflow-hidden font-body text-sm leading-relaxed text-cream/75 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-14 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-gold">Our Approach</span>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s) => (
              <div key={s.n}>
                <p className="font-heading text-4xl text-gold/70">{s.n}</p>
                <h3 className="mt-3 font-heading text-2xl font-light text-cream">{s.t}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/55">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center md:px-12">
        <h2 className="font-heading text-4xl font-light text-ink md:text-6xl">
          Let’s plan your project
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="bg-ink px-8 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-cream transition-colors hover:bg-gold hover:text-ink"
          >
            Book a consultation
          </Link>
          <a
            href={site.phoneHref}
            className="border border-ink/25 px-8 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-ink transition-colors hover:border-gold hover:text-gold"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}

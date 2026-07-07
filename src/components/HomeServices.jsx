import React from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
  {
    title: "Residential",
    sub: "Interior Design",
    img: "/florence/f2.jpg",
    desc: "Homes that hold your story — from apartments to landmark villas.",
  },
  {
    title: "Commercial & Hospitality",
    sub: "Interior Design",
    img: "/florence/f7.jpg",
    desc: "Restaurants, banquets, hotels and workplaces designed to be felt and remembered.",
  },
  {
    title: "Architecture",
    sub: "& Turnkey Build",
    img: "/florence/f8.jpg",
    desc: "Ground-up design and full project delivery, managed end to end.",
  },
];

export default function HomeServices() {
  const navigate = useNavigate();

  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-gold">What we do</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-heading text-5xl font-light text-cream md:text-6xl">
            Disciplines under one roof
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SERVICES.map((s) => (
            <button
              key={s.title}
              onClick={() => navigate("/services")}
              className="group relative h-[440px] overflow-hidden text-left md:h-[560px]"
            >
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10 transition-opacity duration-500 group-hover:from-ink/95" />

              <div className="absolute inset-x-0 bottom-0 p-8">
                <h3 className="font-heading text-3xl font-light text-cream md:text-4xl">
                  {s.title}
                </h3>
                <p className="font-body text-[11px] uppercase tracking-[0.25em] text-gold">
                  {s.sub}
                </p>
                <p className="mt-4 max-h-0 overflow-hidden font-body text-sm leading-relaxed text-cream/75 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {s.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-[0.25em] text-cream/80 group-hover:text-gold">
                  View projects
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

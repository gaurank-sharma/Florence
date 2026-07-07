import React, { useMemo, useState } from "react";
import projects from "../data/projects";
import site from "../data/site";

const CATEGORIES = ["All", "Residential", "Hospitality", "Commercial", "Architecture"];

export default function Work() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="min-h-screen bg-cream">
      {/* Header band */}
      <section className="px-6 pt-32 pb-10 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-taupe">Our Work</span>
          </div>
          <h1 className="font-heading text-5xl font-light leading-[0.95] text-ink md:text-7xl">
            Spaces we’ve brought to life
          </h1>
          <p className="mt-5 max-w-xl font-body text-[15px] leading-relaxed text-ink/60">
            A selection of Florence projects across homes, hospitality and workplaces —
            each designed and executed in-house.
          </p>

          {/* Filters */}
          <div className="no-scrollbar mt-10 flex gap-6 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`shrink-0 font-body text-[13px] uppercase tracking-[0.18em] transition-colors ${
                  filter === c ? "text-gold" : "text-ink/45 hover:text-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <button
              key={p.id}
              onClick={() => setLightbox(p)}
              className="group relative aspect-[4/3] overflow-hidden text-left"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="fl-eyebrow text-[10px] text-gold">{p.category}</span>
                <h3 className="mt-1 font-heading text-2xl font-light text-cream">{p.title}</h3>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-cream/70">{p.location}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink/10 px-6 py-20 text-center md:px-12">
        <h2 className="font-heading text-4xl font-light text-ink md:text-5xl">
          Have a space in mind?
        </h2>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 bg-ink px-8 py-4 font-body text-[12px] uppercase tracking-[0.3em] text-cream transition-colors hover:bg-gold hover:text-ink"
        >
          Start your project
        </a>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 text-3xl text-cream/80 hover:text-gold"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ×
          </button>
          <figure className="max-h-[88vh] max-w-[1200px]" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.title} className="max-h-[80vh] w-full object-contain" />
            <figcaption className="mt-4 text-center">
              <span className="fl-eyebrow text-[10px] text-gold">{lightbox.category}</span>
              <p className="font-heading text-2xl font-light text-cream">{lightbox.title}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

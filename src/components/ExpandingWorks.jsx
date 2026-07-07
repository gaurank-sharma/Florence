import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { featured as projects } from "../data/projects";

export default function ExpandingWorks() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        {/* Section header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="fl-eyebrow text-[11px] text-gold">Selected Works</span>
            </div>
            <h2 className="max-w-2xl font-heading text-5xl font-light leading-tight text-cream md:text-7xl">
              A portfolio of<br className="hidden md:block" /> lived-in luxury
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-relaxed tracking-wide text-cream/55">
            Hover to explore each space. Every Florence project is a bespoke narrative —
            shaped by light, material and the people who live within it.
          </p>
        </div>
      </div>

      {/* Expanding panels */}
      <div
        className="flex h-[68vh] w-full flex-col gap-1 px-3 md:h-[70vh] md:flex-row md:px-6"
        onMouseLeave={() => setActive(0)}
      >
        {projects.map((p, i) => {
          const isActive = i === active;
          return (
            <button
              key={p.id}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onDoubleClick={() => navigate("/work")}
              className="fl-panel relative min-h-[44px] min-w-[44px] overflow-hidden text-left"
              style={{ flexGrow: isActive ? 8 : 1, flexBasis: 0 }}
              aria-label={p.title}
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  isActive ? "scale-100 grayscale-0" : "scale-105 grayscale"
                }`}
              />
              <span
                className={`absolute inset-0 transition-colors duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
                    : "bg-ink/55"
                }`}
              />

              {/* Collapsed vertical index */}
              {!isActive && (
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-heading text-lg text-cream/80 md:[writing-mode:vertical-rl] md:rotate-180 md:bottom-auto md:left-4 md:top-6 md:translate-x-0">
                  {String(p.id).padStart(2, "0")}
                </span>
              )}

              {/* Expanded content */}
              <div
                className={`absolute bottom-0 left-0 w-full p-6 transition-all duration-500 md:p-9 ${
                  isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="fl-eyebrow text-[10px] text-gold">{p.category}</span>
                <h3 className="mt-2 font-heading text-3xl font-light text-cream md:text-5xl">
                  {p.title}
                </h3>
                <div className="mt-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="font-body text-[11px] uppercase tracking-[0.25em] text-cream/70">
                    {p.location}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-14 max-w-[1600px] px-6 md:px-12">
        <button
          onClick={() => navigate("/work")}
          className="group inline-flex items-center gap-4"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/30 transition-all duration-500 group-hover:border-gold group-hover:bg-gold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-cream group-hover:text-ink">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-body text-[12px] uppercase tracking-[0.3em] text-cream/85 group-hover:text-gold">
            View all projects
          </span>
        </button>
      </div>
    </section>
  );
}

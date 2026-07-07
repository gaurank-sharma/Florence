import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { featured as projects } from "../data/projects";

const AUTOPLAY_MS = 5500;

function Hero() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const timer = useRef(null);
  const active = projects[index];

  const go = (next) => {
    setDir(next > index || (index === projects.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + projects.length) % projects.length);
  };

  useEffect(() => {
    timer.current = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const pad2 = (n) => String(n + 1).padStart(2, "0");

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-ink text-cream">
      {/* Background image crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={active.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: 6, ease: "easeOut" } }}
        >
          <img
            src={active.img}
            alt={active.title}
            className="h-full w-full object-cover"
            draggable="false"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />

      {/* Left thumbnail rail (desktop) */}
      <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => go(i)}
            className={`relative h-16 w-24 overflow-hidden transition-all duration-500 ${
              i === index ? "opacity-100" : "opacity-45 hover:opacity-80"
            }`}
            aria-label={p.title}
          >
            <img src={p.img} alt={p.title} className="h-full w-full object-cover" />
            {i === index && <span className="fl-thumb-active pointer-events-none absolute inset-0" />}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-6 md:px-16 lg:pl-40">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-gold" />
              <span className="fl-eyebrow text-[11px] text-gold md:text-[12px]">
                {active.category}
              </span>
            </div>

            <h1 className="font-heading text-6xl font-light leading-[0.95] text-cream md:text-8xl lg:text-[7.5rem]">
              {active.title}
            </h1>

            <p className="mt-5 font-body text-sm tracking-[0.15em] text-cream/70">
              {active.location} &nbsp;·&nbsp; {active.year}
            </p>

            <button
              onClick={() => navigate("/work")}
              className="group mt-10 flex items-center gap-4"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/40 transition-all duration-500 group-hover:border-gold group-hover:bg-gold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-cream transition-colors duration-500 group-hover:text-ink">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-body text-[12px] uppercase tracking-[0.3em] text-cream/90 group-hover:text-gold">
                View Project
              </span>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom bar: brand tagline + counter + arrows */}
      <div className="absolute bottom-8 left-0 z-20 w-full px-6 md:px-16">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between">
          <p className="hidden max-w-xs font-body text-[11px] leading-relaxed tracking-[0.15em] text-cream/55 md:block">
            TIMELESS INTERIORS, CRAFTED FOR HOW YOU LIVE.
          </p>

          <div className="flex items-center gap-6">
            <span className="font-heading text-2xl text-gold">{pad2(index)}</span>
            <span className="h-px w-16 bg-cream/30" />
            <span className="font-heading text-2xl text-cream/50">{pad2(projects.length - 1)}</span>

            <div className="ml-4 flex gap-2">
              <button
                onClick={() => go(index - 1)}
                className="flex h-11 w-11 items-center justify-center border border-cream/30 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                aria-label="Previous"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button
                onClick={() => go(index + 1)}
                className="flex h-11 w-11 items-center justify-center border border-cream/30 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                aria-label="Next"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile thumbnail strip */}
      <div className="no-scrollbar absolute bottom-28 left-0 z-20 flex w-full gap-2 overflow-x-auto px-6 lg:hidden">
        {projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => go(i)}
            className={`relative h-12 w-16 shrink-0 overflow-hidden transition-opacity ${
              i === index ? "opacity-100" : "opacity-50"
            }`}
          >
            <img src={p.img} alt={p.title} className="h-full w-full object-cover" />
            {i === index && <span className="fl-thumb-active pointer-events-none absolute inset-0" />}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Hero;

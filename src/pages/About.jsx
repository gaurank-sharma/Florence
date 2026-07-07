import React, { useEffect, useRef, useState } from "react";

const VALUES = [
  {
    n: "01",
    title: "Listen first",
    body: "Every project begins with your life — how you move, host and rest. Design follows the brief, never the trend.",
  },
  {
    n: "02",
    title: "Craft the detail",
    body: "From bespoke joinery to the last styling object, we obsess over the details that make a space feel resolved.",
  },
  {
    n: "03",
    title: "Deliver end to end",
    body: "Concept, drawings, procurement and site supervision — one accountable team from first sketch to handover.",
  },
];

const STATS = [
  { value: "18+", label: "Years" },
  { value: "240", label: "Projects" },
  { value: "9", label: "Cities" },
  { value: "60", label: "Residences" },
];

function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

const AboutUs = () => {
  const [ref, seen] = useReveal();

  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative flex h-[75vh] items-end overflow-hidden">
        <img
          src="/florence/f6.jpg"
          alt="Florence interior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40" />
        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-16 md:px-12">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-gold">About the studio</span>
          </div>
          <h1 className="font-heading text-6xl font-light leading-[0.95] text-cream md:text-8xl">
            Interior design is<br />our full-time passion
          </h1>
        </div>
      </section>

      {/* Narrative */}
      <section className="mx-auto max-w-[1100px] px-6 py-24 md:px-12 md:py-32">
        <p className="font-heading text-3xl font-light leading-snug text-ink md:text-5xl">
          Florence is an award-winning interior design studio crafting residential,
          hospitality and commercial spaces that feel as considered as they are beautiful.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-8 font-body text-[15px] leading-relaxed text-ink/70 md:grid-cols-2">
          <p>
            We believe great design begins with listening — to the site, the light, and
            the way you truly want to live. Producing ideal aesthetics is the result of a
            long, deliberate process: conversations, brainstorming, sketches, modelling
            and prototyping until the space is unmistakably right.
          </p>
          <p>
            From landmark residences to banquet halls, boutique offices and turnkey
            architecture, our team guides every project with meticulous care — tailor-made
            for your needs. The result is timeless, quietly luxurious, and entirely yours.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-ink/10 pt-12 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-heading text-5xl text-ink">{s.value}</p>
              <div className="mt-2 h-px w-8 bg-gold" />
              <p className="mt-2 font-body text-[11px] uppercase tracking-[0.2em] text-taupe">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink py-24 md:py-32" ref={ref}>
        <div className="mx-auto max-w-[1500px] px-6 md:px-12">
          <div className="mb-14 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-gold">How we work</span>
          </div>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <div
                key={v.n}
                className={`fl-reveal ${seen ? "is-visible" : ""}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <p className="font-heading text-5xl text-gold/70">{v.n}</p>
                <h3 className="mt-4 font-heading text-3xl font-light text-cream">{v.title}</h3>
                <p className="mt-4 font-body text-[15px] leading-relaxed text-cream/60">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

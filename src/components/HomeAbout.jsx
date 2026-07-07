import React, { useEffect, useRef, useState } from "react";

const STATS = [
  { value: "18+", label: "Years of practice" },
  { value: "240", label: "Projects delivered" },
  { value: "60", label: "Bespoke residences" },
  { value: "12", label: "Design awards" },
];

function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

export default function HomeAbout() {
  const [ref, seen] = useReveal();

  return (
    <section className="bg-cream py-24 md:py-32" ref={ref}>
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-16 px-6 md:px-12 lg:grid-cols-2">
        {/* Image */}
        <div className={`fl-reveal ${seen ? "is-visible" : ""}`}>
          <div className="relative">
            <img
              src="/florence/f9.jpg"
              alt="Florence interior"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden bg-ink px-8 py-6 md:block">
              <p className="font-heading text-4xl text-gold">Florence</p>
              <p className="font-body text-[10px] uppercase tracking-[0.3em] text-cream/70">
                Interior Designing
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className={`fl-reveal ${seen ? "is-visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />
            <span className="fl-eyebrow text-[11px] text-taupe">The Studio</span>
          </div>
          <h2 className="font-heading text-5xl font-light leading-[1.05] text-ink md:text-6xl">
            Interior design is our full-time passion
          </h2>
          <div className="mt-8 space-y-5 font-body text-[15px] leading-relaxed text-ink/70">
            <p>
              Florence is an award-winning interior design studio crafting residential,
              hospitality and commercial spaces that feel as considered as they are
              beautiful. We believe great design begins with listening — to the site,
              the light, and the way you truly want to live.
            </p>
            <p>
              From concept and material palettes to bespoke joinery and final styling,
              our team guides every project with meticulous care, tailor-made for your
              needs. The result is timeless, quietly luxurious, and unmistakably yours.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-4xl text-ink md:text-5xl">{s.value}</p>
                <div className="mt-2 h-px w-8 bg-gold" />
                <p className="mt-2 font-body text-[11px] uppercase tracking-[0.15em] text-taupe">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

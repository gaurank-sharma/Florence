import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "../data/logoPaths";

const N = LOGO_PATHS.length;
const DRAW_SPREAD = 1.1;   // how long the stagger window is
const DRAW_DUR = 1.3;      // stroke draw duration per path

const Loader = () => {
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowCurtain(true), 3300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative flex h-screen flex-col items-center justify-center overflow-hidden bg-cream">
      {/* Accent ring gently expanding behind */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-gold/20 md:h-[420px] md:w-[420px]"
      />

      {/* The real logo, drawing itself in (pathLength 0 -> 1, then fill) */}
      <svg viewBox={LOGO_VIEWBOX} className="w-[240px] md:w-[340px]" fill="none">
        {LOGO_PATHS.map((p, i) => {
          const drawDelay = 0.15 + (i / Math.max(N - 1, 1)) * DRAW_SPREAD;
          return (
            <motion.path
              key={i}
              d={p.d}
              transform={`translate(${p.tx},${p.ty})`}
              fill={p.fill}
              stroke={p.fill}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, fillOpacity: 0, opacity: p.cream ? 0 : 1 }}
              animate={{ pathLength: 1, fillOpacity: 1, opacity: 1 }}
              transition={{
                pathLength: { delay: drawDelay, duration: DRAW_DUR, ease: "easeInOut" },
                fillOpacity: { delay: drawDelay + 0.75, duration: 0.6, ease: "easeOut" },
                opacity: { delay: drawDelay + 0.75, duration: 0.3 },
              }}
            />
          );
        })}
      </svg>

      {/* Curtain up */}
      {showCurtain && (
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 bg-ink"
        />
      )}
    </div>
  );
};

export default Loader;

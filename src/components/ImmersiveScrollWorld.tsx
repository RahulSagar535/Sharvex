import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import "./ImmersiveScrollWorld.css";

export function ImmersiveScrollWorld() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % projects.length);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  const current = projects[currentIndex];
  const nextIdx = (currentIndex + 1) % projects.length;

  return (
    <section className="fp-section">
      <div className="fp-inner">

        {/* ── LEFT PANEL ── */}
        <div className="fp-left">

          {/* Stable "Featured Projects" label — never changes */}
          <span className="fp-label">Featured Projects</span>

          {/* Per-project type label */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${currentIndex}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <p className="fp-stable-heading">{current.type}</p>
            </motion.div>
          </AnimatePresence>

          {/* Dynamic heading */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={`heading-${currentIndex}`}
              className="fp-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {current.title.split("\n").map((line, i) => (
                <span key={i} style={{ display: "block" }}>{line}</span>
              ))}
            </motion.h2>
          </AnimatePresence>

          {/* Dynamic description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentIndex}`}
              className="fp-description"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: "easeOut", delay: 0.06 }}
            >
              {current.shortLocation}
            </motion.p>
          </AnimatePresence>

          {/* CTA */}
          <button className="fp-btn" onClick={nextSlide}>
            Explore The Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* ── RIGHT PANEL – CAROUSEL ── */}
        <div className="fp-right">
          <div className="fp-track-outer">

            {/* Animated track — slides by moving the whole strip */}
            <motion.div
              ref={trackRef}
              className="fp-track"
              animate={{ x: `${-currentIndex * 386}px` }}
              transition={{ type: "spring", stiffness: 210, damping: 36, mass: 1 }}
            >
              {projects.map((project, idx) => {
                const isActive = idx === currentIndex;
                const isNext = idx === nextIdx;
                return (
                  <motion.div
                    key={idx}
                    className={`fp-card ${isActive ? "fp-card-primary" : "fp-card-secondary"}`}
                    animate={{
                      opacity: isActive ? 1 : isNext ? 1 : 0.3,
                    }}
                    transition={{ duration: 0.35 }}
                  >
                    <img
                      src={project.image}
                      alt={project.title.replace("\n", " ")}
                      loading="lazy"
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Controls bottom-right of the right panel */}
          <div className="fp-controls">
            <button
              className="fp-ctrl-btn"
              onClick={prevSlide}
              aria-label="Previous project"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className="fp-ctrl-btn"
              onClick={nextSlide}
              aria-label="Next project"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
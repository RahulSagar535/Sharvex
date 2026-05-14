import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

/* ─── Types ─── */
interface Stat { value: string; label: string }
interface Testimonial {
  name: string; company: string;
  avatarSrc: string; rating: number; quote: string;
}

/* ─── Data — 3 cards ─── */
const stats: Stat[] = [
  { value: "80+",   label: "Happy clients" },
  { value: "$12M+", label: "Revenue added" },
  { value: "4.9",   label: "Average Rating" },
];

const testimonials: Testimonial[] = [
  {
    name: "Sophia Carter",
    company: "Velora — Founder",
    avatarSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    rating: 5.0,
    quote: "Collaborating with Sharvex was seamless. The vision was clearly understood, and the designs genuinely reflect our brand identity.",
  },
  {
    name: "James Walker",
    company: "Startup Founder",
    avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    rating: 4.7,
    quote: "Working with this team was effortless. The vision was understood perfectly, and the designs truly represent our brand.",
  },
  {
    name: "Emily Stone",
    company: "Creative Director",
    avatarSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    rating: 5.0,
    quote: "Every detail was crafted with precision. The final experience genuinely stands out and elevated our entire product.",
  },
];

/* ─── StarRating ─── */
const StarRating = ({ rating }: { rating: number }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
    <span style={{ color: "#fff", fontWeight: 700, fontSize: "14px" }}>
      {rating.toFixed(1)}
    </span>
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13}
          style={{
            color: i < Math.floor(rating) ? "#FFD700" : "rgba(255,255,255,0.2)",
            fill:  i < Math.floor(rating) ? "#FFD700" : "transparent",
          }}
        />
      ))}
    </div>
  </div>
);



/*
 * ─── StickyCard ───
 *
 * Each card uses  position: sticky  so it pins in place as the
 * section is scrolled through. Later cards have higher z-index
 * so they slide over and cover earlier cards — exactly like the
 * 21st.dev / Apple presentation stacking.
 *
 * REQUIRES: overflow-x: clip (not hidden) on body — ✅ fixed in
 *           design-system.css. "clip" has no scroll-container
 *           side-effect, so sticky works normally again.
 */
const CARD_STICKY_BASE = 84;   // px — just below the floating navbar (~64px)
const CARD_PEEK        = 16;   // px — only avatar-bar height peeks; text+rating hidden behind next card

const StickyCard = ({ t, index, inView }: { t: Testimonial; index: number; inView: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    style={{
      position: "sticky",
      top: `${CARD_STICKY_BASE + index * CARD_PEEK}px`,
      zIndex: index + 1,
      /* NO marginBottom — gap on the container handles initial spacing */
    }}
  >
    <div
      style={{
        /*
         * FULLY OPAQUE background — prevents card 1's text from bleeding
         * through card 2 when stacked. Even 0.05 alpha can show through.
         */
        background: "#1c1c21",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "22px",
        padding: "28px 32px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.55)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
        cursor: "default",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,255,255,0.2)";
        el.style.boxShadow = "0 16px 60px rgba(0,0,0,0.7)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = "rgba(255,255,255,0.09)";
        el.style.boxShadow = "0 8px 40px rgba(0,0,0,0.55)";
      }}
    >
      {/* Avatar + Name */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "14px" }}>
        <img
          src={t.avatarSrc} alt={t.name}
          style={{ width: "50px", height: "50px", borderRadius: "12px", objectFit: "cover", flexShrink: 0 }}
        />
        <div>
          <p style={{
            margin: 0, color: "#ffffff", fontWeight: 700,
            fontSize: "18px", letterSpacing: "-0.01em", lineHeight: 1.2,
            fontFamily: "'Cabinet Grotesk', sans-serif",
          }}>
            {t.name}
          </p>
          <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.4)", fontSize: "13px", fontFamily: "'Karla', sans-serif" }}>
            {t.company}
          </p>
        </div>
      </div>

      {/* Stars */}
      <div style={{ marginBottom: "14px" }}>
        <StarRating rating={t.rating} />
      </div>

      {/* Quote */}
      <p style={{
        margin: 0, color: "rgba(255,255,255,0.6)",
        fontSize: "15px", lineHeight: 1.8, letterSpacing: "-0.005em",
        fontFamily: "'Karla', sans-serif",
      }}>
        &ldquo;{t.quote}&rdquo;
      </p>
    </div>
  </motion.div>
);

/* ─── Main ─── */
export default function ClientsSection() {
  const rightRef  = useRef<HTMLDivElement>(null);
  const leftRef   = useRef(null);
  const leftInView = useInView(leftRef, { once: true, margin: "-60px" });
  const rightInView = useInView(rightRef, { once: true, margin: "-60px" });

  /*
   * EXTRA_SCROLL: give the right column enough height for all 3 cards
   * to reach their sticky positions. Card height ≈ 200px; 2 transitions
   * = 2 × 200 = 400px. Use 280px — enough for stack, no empty void after.
   */
  const EXTRA_SCROLL = 280;

  return (
    <section
      style={{
        background:
          "radial-gradient(ellipse at 35% 0%, rgba(255,255,255,0.04) 0%, transparent 50%), #050505",
        paddingTop: "100px",
        paddingBottom: "110px",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1.1fr",
          gap: "72px",
          alignItems: "start",
        }}
      >

        {/* ── LEFT — sticky ── */}
        <motion.div
          ref={leftRef}
          initial={{ opacity: 0, y: 32 }}
          animate={leftInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "520px",
            width: "100%",
            position: "sticky",
            top: "96px",
            alignSelf: "flex-start",
            zIndex: 1,
          }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              border: "0.5px solid rgba(255,255,255,0.12)",
              borderRadius: "999px",
              padding: "6px 14px 6px 10px",
              marginBottom: "28px",
              width: "fit-content",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#22c55e",
                flexShrink: 0,
                boxShadow: "0 0 6px 1px rgba(34,197,94,0.6)",
              }}
            />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: "0.02em",
              }}
            >
              Happy Clients
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontStyle: "italic",
              fontWeight: 900,
              fontSize: "clamp(72px, 10vw, 120px)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              textTransform: "uppercase",
              margin: 0,
              marginBottom: "28px",
            }}
          >
            Clients<br />Love Us
          </motion.h2>

          {/* Sub copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "15px",
              fontWeight: 400,
              color: "#a0a0a0",
              lineHeight: 1.7,
              maxWidth: "380px",
              margin: 0,
              marginBottom: "40px",
            }}
          >
            Trusted by 100+ innovative founders and premium brands — delivering world-class design and results that speak for themselves.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", gap: "0", marginBottom: "40px" }}
          >
            {stats.map((s, idx) => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  border: "0.5px solid rgba(255,255,255,0.1)",
                  borderRight: idx === stats.length - 1 ? "0.5px solid rgba(255,255,255,0.1)" : "none",
                  borderRadius: idx === 0 ? "12px 0 0 12px" : idx === stats.length - 1 ? "0 12px 12px 0" : "0",
                  padding: "18px 20px",
                  transition: "background 0.25s, border-color 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = "rgba(255,255,255,0.04)";
                  el.style.borderColor = "rgba(255,255,255,0.22)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.background = "transparent";
                  el.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: "34px",
                    color: "#ffffff",
                    letterSpacing: "-0.01em",
                    lineHeight: 1,
                    marginBottom: "5px",
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11.5px",
                    fontWeight: 400,
                    color: "#a0a0a0",
                    letterSpacing: "0.02em",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={leftInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <button
              onClick={() => { window.location.hash = "#work"; }}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: "15px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "13px 30px",
                borderRadius: "999px",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
                display: "inline-flex",
                alignItems: "center",
                background: "transparent",
                border: "0.5px solid rgba(255,255,255,0.3)",
                color: "rgba(255,255,255,0.85)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,255,255,0.06)";
                el.style.borderColor = "rgba(255,255,255,0.55)";
                el.style.color = "#ffffff";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "transparent";
                el.style.borderColor = "rgba(255,255,255,0.3)";
                el.style.color = "rgba(255,255,255,0.85)";
                el.style.transform = "translateY(0)";
              }}
            >
              See All Projects
            </button>
            <button
              onClick={() => { window.location.hash = "#contact-page"; }}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: "15px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "13px 30px",
                borderRadius: "999px",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
                display: "inline-flex",
                alignItems: "center",
                background: "#ffffff",
                border: "0.5px solid #ffffff",
                color: "#000000",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "#e8e8e8";
                el.style.transform = "translateY(-1px)";
                el.style.boxShadow = "0 6px 24px rgba(255,255,255,0.15)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "#ffffff";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              Contact Now
            </button>
          </motion.div>
        </motion.div>

        {/* ── RIGHT — stacking sticky cards ── */}
        {/*
         * paddingBottom gives the section enough vertical space
         * so each card can reach its sticky top and stay there
         * while the next card slides over it.
         *
         * The container is NOT overflow:hidden — sticky needs to
         * see the page scroll.
         */}
        <div
          ref={rightRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",          /* ← 12px initial gap between cards */
            paddingBottom: `${EXTRA_SCROLL}px`,
          }}
        >
          {testimonials.map((t, i) => (
            <StickyCard key={t.name} t={t} index={i} inView={rightInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

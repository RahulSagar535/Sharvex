import { motion } from "motion/react";
import {
  TestimonialsColumn,
  type Testimonial,
} from "@/components/ui/testimonials-columns";

const testimonials: Testimonial[] = [
  {
    text: "Working with Sharvex completely transformed our digital presence. The attention to detail and execution quality were outstanding.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    name: "Sophia Carter",
    role: "Founder, Velora",
  },
  {
    text: "The UI feels world-class. Smooth animations, premium design system, and incredibly fast development turnaround.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    name: "James Walker",
    role: "Startup Founder",
  },
  {
    text: "Sharvex delivered exactly what we envisioned — modern, scalable, and visually unforgettable.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
    name: "Emily Stone",
    role: "Creative Director",
  },
  {
    text: "From branding to development, every detail felt intentional and premium. Truly a cut above the rest.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    name: "Daniel Ross",
    role: "CEO",
  },
  {
    text: "The AI integrations streamlined our workflow and elevated the entire customer experience significantly.",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400",
    name: "Olivia Bennett",
    role: "Operations Lead",
  },
  {
    text: "One of the smoothest collaborations we have ever had. Exceptional communication and flawless execution.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400",
    name: "Michael Reed",
    role: "Product Manager",
  },
  {
    text: "Every section feels crafted with precision. The final experience genuinely stands out from the competition.",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=400",
    name: "Nathan Cole",
    role: "Brand Strategist",
  },
  {
    text: "The final product exceeded expectations in both aesthetics and performance. We could not be happier.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
    name: "Emma Wilson",
    role: "Marketing Director",
  },
  {
    text: "Beautiful design language combined with strong engineering execution. The result truly speaks for itself.",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=400",
    name: "Ryan Brooks",
    role: "Tech Lead",
  },
];

const firstColumn  = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn  = testimonials.slice(6, 9);

// Responsive hook to show/hide columns
function useWindowWidth() {
  const [width, setWidth] = React.useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  React.useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

import React from "react";

export default function TestimonialsSection() {
  const width = useWindowWidth();
  const showSecond = width >= 768;
  const showThird  = width >= 1024;

  return (
    <section
      style={{
        backgroundColor: "#f5f5f3",
        padding: "120px 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: "999px",
              padding: "6px 20px",
              fontSize: "13px",
              fontWeight: 500,
              backgroundColor: "#ffffff",
              color: "#0b1020",
              marginBottom: "28px",
            }}
          >
            Testimonials
          </div>

          <h2
            style={{
              fontSize: "clamp(36px, 5vw, 60px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: "#0b1020",
              lineHeight: 1.1,
              margin: "0 0 20px",
            }}
          >
            What our clients say.
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "rgba(0,0,0,0.5)",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Voices from visionary founders and premium brands.
          </p>
        </motion.div>

        {/* ── Columns container ── */}
        <div
          style={{
            marginTop: "72px",
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "24px",
            height: "700px",
            overflow: "hidden",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />

          {showSecond && (
            <TestimonialsColumn testimonials={secondColumn} duration={19} />
          )}

          {showThird && (
            <TestimonialsColumn testimonials={thirdColumn} duration={17} />
          )}
        </div>

      </div>
    </section>
  );
}

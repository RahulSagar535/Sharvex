import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import WorkShowcase from './WorkShowcase';
import FinalCTA from './FinalCTA';
import './WorkPage.css';




const WorkPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="work-page">
      {/* HERO SECTION - W1 VARIANT */}
      <section className="w1-hero">
        <div className="w1-kicker">— Creative Developer · Hyderabad · 2025 —</div>

        <div className="w1-words">
          <span className="w1-word"><span className="w1-word-inner">BUILD.</span></span>
          <span className="w1-word"><span className="w1-word-inner">DESIGN.</span></span>
          <span className="w1-word"><span className="w1-word-inner">LAUNCH.</span></span>
        </div>

        <div className="w1-bottom">
          <p className="w1-desc">
            High-end web development, UI/UX design, and AI-driven solutions crafted for visionary brands that refuse to be ordinary.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <div className="w1-scroll">Scroll to explore</div>
            <a href="#work-portfolio" className="w1-vmw" onClick={(e) => {
              e.preventDefault();
              document.getElementById('work-portfolio')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              View My Work ↗
            </a>
          </div>
        </div>
      </section>

      {/* PREMIUM PROJECTS SHOWCASE */}
      <WorkShowcase />


      {/* STATS STRIP - W1 VARIANT */}
      <div className="w1-strip">
        <div className="w1-stat">
          <span className="w1-stat-num">50+</span>
          <span className="w1-stat-label">Projects</span>
        </div>
        <div className="w1-stat">
          <span className="w1-stat-num">3yr</span>
          <span className="w1-stat-label">Experience</span>
        </div>
        <div className="w1-stat">
          <span className="w1-stat-num">100%</span>
          <span className="w1-stat-label">Remote</span>
        </div>
        <div className="w1-stat">
          <span className="w1-stat-num">5</span>
          <span className="w1-stat-label">Core Team</span>
        </div>
      </div>

      {/* PHILOSOPHY SECTION */}
      <section className="work-philosophy">
        <div className="container">
          <motion.div
            className="work-philosophy-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p>
              We build digital products with obsessive attention to detail, motion, performance, and conversion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <FinalCTA />
    </div>
  );
};

export default WorkPage;

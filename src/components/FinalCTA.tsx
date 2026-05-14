import React from 'react';
import { motion } from 'framer-motion';
import './FinalCTA.css';

const FinalCTA: React.FC = () => {
  return (
    <section className="final-cta">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          READY TO BUILD SOMETHING EXCEPTIONAL?
        </motion.h2>
        <div className="final-cta-btns">
          <button className="final-btn-primary" onClick={() => window.location.hash = '#contact-page'}>
            START A PROJECT
          </button>
          <button className="final-btn-secondary" onClick={() => window.location.hash = '#contact-page'}>
            BOOK A CALL
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;

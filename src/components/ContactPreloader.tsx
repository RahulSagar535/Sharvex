import React, { useEffect, useRef } from 'react';
import './ContactPreloader.css';

interface ContactPreloaderProps {
  onComplete: () => void;
}

const ContactPreloader: React.FC<ContactPreloaderProps> = ({ onComplete }) => {
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const humanRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    const counter = counterRef.current;
    const leftCurtain = leftCurtainRef.current;
    const rightCurtain = rightCurtainRef.current;
    const content = contentRef.current;
    const human = humanRef.current;
    const pulse = pulseRef.current;

    // Progress bar fills in 1.5s
    requestAnimationFrame(() => {
      if (progress) {
        progress.style.transition = 'width 1.5s ease';
        progress.style.width = '100%';
      }
    });

    // Counter 0 → 100 over 1.5s
    let count = 0;
    const counterInterval = setInterval(() => {
      count += 2;
      if (counter) counter.textContent = Math.min(count, 100) + '%';
      if (count >= 100) clearInterval(counterInterval);
    }, 15);

    // 300ms — character enters
    const enterTimer = setTimeout(() => {
      if (human) {
        human.style.opacity = '1';
        human.classList.add('walking');
        human.style.transition = 'left 0.7s cubic-bezier(0.25, 0.1, 0.15, 1)';
        human.style.left = 'calc(50% - 80px)';
      }
    }, 300);

    // 1000ms — stop walking
    const stopTimer = setTimeout(() => {
      if (human) human.classList.remove('walking');
    }, 1000);

    // 1100ms — first knock
    const knock1Timer = setTimeout(() => {
      if (human) {
        human.classList.add('knock1');
        setTimeout(() => human.classList.remove('knock1'), 250);
      }
    }, 1100);

    // 1300ms — second knock
    const knock2Timer = setTimeout(() => {
      if (human) {
        human.classList.add('knock2');
        setTimeout(() => human.classList.remove('knock2'), 250);
      }
    }, 1300);

    // 1400ms — seam pulse
    const pulseTimer = setTimeout(() => {
      pulse?.classList.add('active');
    }, 1400);

    // 1500ms — fade out
    const fadeTimer = setTimeout(() => {
      if (content) {
        content.style.transition = 'opacity 0.2s ease';
        content.style.opacity = '0';
      }
      if (human) {
        human.style.transition = 'opacity 0.2s ease';
        human.style.opacity = '0';
      }
    }, 1500);

    // 1650ms — curtains split
    const curtainTimer = setTimeout(() => {
      if (leftCurtain) {
        leftCurtain.style.transition = 'transform 1.4s cubic-bezier(0.76, 0, 0.24, 1)';
        leftCurtain.style.transform = 'translateX(-100%)';
      }
      if (rightCurtain) {
        rightCurtain.style.transition = 'transform 1.4s cubic-bezier(0.76, 0, 0.24, 1)';
        rightCurtain.style.transform = 'translateX(100%)';
      }
    }, 1650);

    // 3200ms — done (1650 + 1400 + 150ms buffer)
    const completeTimer = setTimeout(() => onComplete(), 3200);

    return () => {
      clearInterval(counterInterval);
      clearTimeout(enterTimer);
      clearTimeout(stopTimer);
      clearTimeout(knock1Timer);
      clearTimeout(knock2Timer);
      clearTimeout(pulseTimer);
      clearTimeout(fadeTimer);
      clearTimeout(curtainTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div id="contact-preloader">
      <div className="curtain-left" ref={leftCurtainRef} />
      <div className="curtain-right" ref={rightCurtainRef} />
      <div className="curtain-seam" />

      <div className="cp-corner tl" />
      <div className="cp-corner tr" />
      <div className="cp-corner bl" />
      <div className="cp-corner br" />

      {/* ── CINEMATIC HUMAN ─────────────────────────── */}
      <div className="cp-human" ref={humanRef}>
        <svg width="80" height="140" viewBox="0 0 80 140" xmlns="http://www.w3.org/2000/svg">
          {/* Head */}
          <circle cx="36" cy="13" r="11" fill="rgba(255,255,255,0.93)" />
          {/* Neck */}
          <rect x="31" y="23" width="10" height="8" rx="3" fill="rgba(255,255,255,0.88)" />
          {/* Torso */}
          <path d="M20 31 C24 29 31 28 36 28 C41 28 49 29 52 31 L50 82 C46 84 40 85 36 85 C32 85 26 84 22 82 Z"
            fill="rgba(255,255,255,0.90)" />
          {/* Back arm — left, dimmer, subtle counter-swing */}
          <rect className="human-arm-back" x="9" y="31" width="11" height="40" rx="5.5"
            fill="rgba(255,255,255,0.35)" />
          {/* KNOCK ARM — right, pivots at shoulder for the knock */}
          <g className="cp-knock-arm">
            <rect x="53" y="31" width="11" height="40" rx="5.5" fill="rgba(255,255,255,0.88)" />
            <rect x="55" y="66" width="8" height="20" rx="4" fill="rgba(255,255,255,0.72)" />
          </g>
          {/* Front leg */}
          <rect className="human-leg-f" x="23" y="83" width="14" height="52" rx="7"
            fill="rgba(255,255,255,0.88)" />
          {/* Back leg */}
          <rect className="human-leg-b" x="37" y="83" width="14" height="46" rx="7"
            fill="rgba(255,255,255,0.42)" />
        </svg>
      </div>

      {/* ── SEAM PULSE ──────────────────────────────── */}
      <div className="cp-seam-pulse" ref={pulseRef} />

      {/* ── CURTAIN CONTENT ─────────────────────────── */}
      <div className="curtain-content" ref={contentRef}>
        <p className="cc-label">— CONNECTING —</p>
        <span className="cc-line1">LET'S</span>
        <span className="cc-line2">CONNECT.</span>
        <p className="cc-sub">keerthan jakkaraju · creative developer · hyderabad</p>
        <div className="cc-counter" ref={counterRef}>0%</div>
        <div className="cc-progress-wrap">
          <div className="cc-progress-inner" ref={progressRef} />
        </div>
      </div>
    </div>
  );
};

export default ContactPreloader;

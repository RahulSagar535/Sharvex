import React, { useState, useEffect, useRef } from 'react';
import './FAQ.css';

const faqs = [
  {
    question: 'How do I start a project with you?',
    answer: 'Simply reach out via the contact form or book a discovery call. We\'ll discuss your vision, goals, and timeline — then craft a tailored proposal within 24 hours. No lengthy onboarding. We move fast.'
  },
  {
    question: 'What is your typical project timeline?',
    answer: 'Most projects run 4–8 weeks from kickoff to launch, depending on scope and complexity. Branding projects can be as fast as 2 weeks. Full-stack web apps with AI integrations are typically 6–10 weeks. We keep you in the loop at every stage.'
  },
  {
    question: 'Do you work with startups on a budget?',
    answer: 'Absolutely. We\'ve built products for pre-seed founders and Series B companies alike. Budget constraints drive creativity — we scope projects to what genuinely moves the needle for your stage. No bloat, no fluff.'
  },
  {
    question: 'What tech stack do you specialize in?',
    answer: 'React, Next.js, Tailwind CSS, Node.js, and Framer — the same stack powering Sharvex. We also integrate AI/ML APIs, build custom LLM pipelines, and connect third-party services. If it exists on the web, we can build it.'
  },
  {
    question: 'Do you offer post-launch support?',
    answer: 'Yes. Every project includes a 30-day post-launch support window. Beyond that, we offer flexible retainer plans for ongoing updates, performance monitoring, and new feature development. We\'re a long-term partner, not a one-time vendor.'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const items = itemsRef.current;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = items.indexOf(entry.target as HTMLDivElement);
          if (idx !== -1) {
            setTimeout(() => {
              setVisibleItems(prev => prev.includes(idx) ? prev : [...prev, idx]);
            }, idx * 80);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    items.forEach(item => {
      if (item) observer.observe(item);
    });

    return () => {
      items.forEach(item => {
        if (item) observer.unobserve(item);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <section className="faq-wrapper-section">
      <div className="faq-wrapper">
        <div className="faq-heading">
          <div className="faq-eyebrow">
            <span className="faq-eyebrow-line"></span>
            <span className="faq-eyebrow-text">Support</span>
          </div>
          <h2 className="faq-title">
            Frequently asked<br /><em>questions.</em>
          </h2>
          <p className="faq-subtitle">Got questions? We've got answers.</p>
        </div>

        <div className="faq-list" id="faqList">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={el => { itemsRef.current[index] = el; }}
              className={`faq-item ${visibleItems.includes(index) ? 'visible' : ''} ${openIndex === index ? 'open' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="faq-header">
                <div className="faq-left">
                  <span className="faq-dot"></span>
                  <span className="faq-question">{faq.question}</span>
                </div>
                <div className="faq-arrow">
                  <svg viewBox="0 0 10 10" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3.5 L5 6.5 L8 3.5" />
                  </svg>
                </div>
              </div>
              <div className="faq-answer-wrap">
                <div className="faq-answer">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

import React from 'react';
import './ServiceTeaser.css';

const ServiceTeaser: React.FC = () => {
  const capabilities = [
    { id: '01', name: 'UI/UX Design', description: 'Crafting intuitive interfaces and beautiful experiences.', tags: ['Figma', 'Prototyping'], href: '#services' },
    { id: '02', name: 'Web Development', description: 'Building high-performance apps with modern tech stacks.', tags: ['React', 'Next.js'], href: '#services' },
    { id: '03', name: 'AI Integration', description: 'Custom LLM workflows to elevate your business.', tags: ['OpenAI', 'LangChain'], href: '#services' },
    { id: '04', name: 'Brand Identity', description: 'Designing unique brand languages that stand out.', tags: ['Logo', 'Styleguide'], href: '#services' },
    { id: '05', name: 'Strategy', description: 'Data-driven insights to scale your digital presence.', tags: ['SEO', 'Analysis'], href: '#services' },
  ];

  return (
    <section className="service-teaser-section" id="services">
      <div className="teaser-container">
        <div className="v4-eyebrow">
          <span className="v4-eyebrow-text">What we build</span>
        </div>

        <h2 className="v4-headline">
          Everything your brand<br />needs to <em>go live.</em>
        </h2>

        <p className="v4-body">
          High-end web development, UI/UX design, and AI-driven solutions —<br />
          crafted for visionary brands that refuse to be ordinary.
        </p>

        <div className="v4-btns">
          <a 
            href="#services" 
            className="v4-btn-primary"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#services';
            }}
          >
            View All Services →
          </a>
          <a 
            href="#contact-page" 
            className="v4-btn-ghost"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#contact-page';
            }}
          >
            Let's Talk
          </a>
        </div>

        <div className="v4-cap-row">
          {capabilities.map((cap) => (
            <a 
              key={cap.id} 
              href={cap.href} 
              className="v4-cap-item"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#services';
              }}
            >
              <span className="v4-cap-num">{cap.id}</span>
              <span className="v4-cap-name">{cap.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTeaser;

import { useEffect, useRef, useState } from 'react';
import './Contact.css';

const Contact = () => {
  // Add Google Fonts for this variant
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;700;900&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@300;400&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);
  const heroRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    budget: '',
    timeline: '',
    services: [] as string[],
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleService = (service: string) => {
    setFormData(prev => {
      if (prev.services.includes(service)) {
        return { ...prev, services: prev.services.filter(s => s !== service) };
      }
      return { ...prev, services: [...prev.services, service] };
    });
  };

  const setBudget = (budget: string) => setFormData(prev => ({ ...prev, budget }));
  const setTimeline = (timeline: string) => setFormData(prev => ({ ...prev, timeline }));

  const getMessageBody = () => {
    let text = "Hey Keerthan, Let's start a project!\n\n";
    if (formData.name) text += `*Name:* ${formData.name}\n`;
    if (formData.email) text += `*Email:* ${formData.email}\n`;
    if (formData.whatsapp) text += `*WhatsApp:* ${formData.whatsapp}\n`;
    if (formData.company) text += `*Company:* ${formData.company}\n`;
    if (formData.budget) text += `*Budget:* ${formData.budget}\n`;
    if (formData.timeline) text += `*Timeline:* ${formData.timeline}\n`;
    if (formData.services.length > 0) text += `*Services:* ${formData.services.join(', ')}\n`;
    if (formData.message) text += `*Description:* ${formData.message}\n`;
    return encodeURIComponent(text);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Trigger entry animations after mount
    const timer = setTimeout(() => {
      if (heroRef.current) {
        heroRef.current.querySelectorAll('.anim-in').forEach((el) => {
          (el as HTMLElement).style.opacity = '1';
          (el as HTMLElement).style.transform = 'translateY(0)';
        });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="contact-page" ref={heroRef}>
      {/* Dot grid background */}
      <div className="contact-dot-grid" aria-hidden="true" />

      {/* SECTION 1 — HERO TEXT */}
      <section className="contact-hero">
        {/* Eyebrow badge */}
        <div className="contact-badge anim-in">
          <span className="contact-badge-dot" />
          OPEN FOR NEW PROJECTS — 2025
        </div>

        <div className="contact-hero-lines">
          <h1 className="contact-line1 anim-in" style={{ transitionDelay: '0s' }}>READY TO</h1>
          <h1 className="contact-line2 anim-in" style={{ transitionDelay: '0.1s' }}>BUILD THE</h1>
          <h1 className="contact-line3 anim-in" style={{ transitionDelay: '0.2s' }}>FUTURE?</h1>
        </div>

        <p className="contact-hero-desc anim-in" style={{ transitionDelay: '0.3s' }}>
          Drop a message. Let's make something the internet hasn't seen — fast, beautiful, and built to last.
        </p>
      </section>

      {/* SECTION 2 — SPLIT PANEL FORM */}
      <section className="contact-v1-section animate-in">
        <div className="v1">
          <div className="v1-left">
            <div>
              <div className="v1-top-bar">
                <span className="v1-kicker">Start a conversation</span>
                <div className="v1-avail"><span></span>Available Now</div>
              </div>
              <h1 className="v1-headline">
                <span className="line1">LET'S</span>
                <span className="line2">CONNECT.</span>
              </h1>
              <p className="v1-sub">Tell us about your project and we'll get back within 24 hours with a tailored proposal.</p>
            </div>
            <div className="v1-contact-info">
              <div className="v1-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 5h18M3 12h18M3 19h18"/></svg>
                sharvexofficial@gmail.com
              </div>
              <div className="v1-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                6300814726
              </div>
            </div>
          </div>
        
          <div className="v1-right">
            <div className="v1-grid2">
              <div className="field">
                <input type="text" placeholder="Full Name *" name="name" value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="field">
                <input type="email" placeholder="Email Address *" name="email" value={formData.email} onChange={handleInputChange} />
              </div>
            </div>
            <div className="v1-grid2">
              <div className="field">
                <input type="tel" placeholder="WhatsApp Number" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} />
              </div>
              <div className="field">
                <input type="text" placeholder="Company / Brand" name="company" value={formData.company} onChange={handleInputChange} />
              </div>
            </div>
            <div>
              <div className="field-label">Budget Range</div>
              <div className="pill-group">
                {['< ₹25K', '₹25K–₹75K', '₹75K–₹2L', '₹2L–₹5L', '₹5L+'].map(b => (
                  <button key={b} type="button" className={`pill-btn ${formData.budget === b ? 'active' : ''}`} onClick={() => setBudget(b)}>{b}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="field-label">Timeline</div>
              <div className="pill-group">
                {['ASAP', '1 Month', '2-3 Months', '3-6 Months', 'Flexible'].map(t => (
                  <button key={t} type="button" className={`pill-btn ${formData.timeline === t ? 'active' : ''}`} onClick={() => setTimeline(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="field-label">Services Needed <span style={{color: 'var(--dim)', fontSize: '.55rem', letterSpacing: '.12em'}}> (select all that apply)</span></div>
              <div className="checkbox-group">
                {['Web Design', 'Web Development', 'AI Integrations', 'UI/UX Design', 'Branding', 'SaaS Development', 'E-commerce', 'Automation Systems', 'Portfolio Website', 'Landing Pages', 'SEO Optimization'].map(s => (
                  <button key={s} type="button" className={`check-btn ${formData.services.includes(s) ? 'active' : ''}`} onClick={() => toggleService(s)}>
                    <span className="cb-dot"></span>{s}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <textarea placeholder="Project Description — tell us what you're building..." name="message" value={formData.message} onChange={handleInputChange}></textarea>
            </div>
            <div className="cta-row">
              <button className="wa-btn" onClick={() => window.open(`https://wa.me/916300814726?text=${getMessageBody()}`, '_blank')}>
                <svg className="icon-wa" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.486 2 2 6.486 2 12c0 1.779.465 3.524 1.348 5.063L2 22l5.09-1.33A9.96 9.96 0 0012 22c5.514 0 10-4.486 10-10S17.514 2 12 2zm0 18a7.95 7.95 0 01-4.29-1.251l-.308-.182-3.02.789.808-2.946-.199-.32A7.964 7.964 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/></svg>
                Start the Conversation →
              </button>
              <button className="email-btn" onClick={() => window.open(`mailto:sharvexofficial@gmail.com?subject=New Project Inquiry&body=${getMessageBody()}`, '_blank')}>
                <svg className="icon-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
                Send via Email
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — STATS */}
      <section className="contact-stats">
        <div className="contact-stat-col">
          <div className="contact-stat-label">PROJECTS DELIVERED</div>
          <div className="contact-stat-number">50<span className="contact-stat-suffix">+</span></div>
          <p className="contact-stat-text">Web, design &amp; AI solutions for brands across India and beyond.</p>
        </div>
        <div className="contact-stat-col">
          <div className="contact-stat-label">RESPONSE TIME</div>
          <div className="contact-stat-number">24<span className="contact-stat-suffix">h</span></div>
          <p className="contact-stat-text">Every inquiry gets a thoughtful reply within one business day.</p>
        </div>
        <div className="contact-stat-col">
          <div className="contact-stat-label">SATISFACTION RATE</div>
          <div className="contact-stat-number">100<span className="contact-stat-suffix">%</span></div>
          <p className="contact-stat-text">Every client. Every project. No exceptions, no compromises.</p>
        </div>
      </section>

      {/* SCROLLING TICKER */}

    </div>
  );
};

export default Contact;

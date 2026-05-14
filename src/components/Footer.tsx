import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const openWhatsApp = () =>
    window.open(
      "https://wa.me/916300814726?text=Hey%2C+Let%27s+start+a+project",
      '_blank'
    );

  return (
    <footer className="site-footer">
      {/* Scrolling marquee */}
      <div className="footer-marquee-bar">
        <div className="footer-marquee-track">
          {[1, 2, 3, 4].map((set) =>
            ['Motion', 'Design', 'Development', 'AI Solutions', 'Branding', 'Strategy'].map((item, i) => (
              <span key={`${set}-${i}`} className="footer-marquee-item">
                {item} <span className="footer-marquee-sep">✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* 4-column grid — starts directly after ticker */}
      <div className="footer-grid">

        {/* COLUMN 1 — Brand */}
        <div className="footer-brand-col">
          <a href="/" className="footer-logo" onClick={goHome}>
            SHARVEX<span className="footer-logo-tm">™</span>
          </a>
          <p className="footer-tagline">
            High-end web development, UI/UX design &amp; AI-driven solutions.
          </p>
          <div className="footer-availability">
            <span className="footer-avail-dot" />
            Available for new projects — {year}
          </div>

          {/* Social icons */}
          <div className="footer-social-row">
            <button className="footer-social-btn" onClick={() => window.open('https://twitter.com', '_blank')} aria-label="Twitter">
              <svg width="15" height="15" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </button>
            <button className="footer-social-btn" onClick={() => window.open('https://github.com', '_blank')} aria-label="GitHub">
              <svg width="15" height="15" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </button>
            <button className="footer-social-btn" onClick={() => window.open('https://linkedin.com', '_blank')} aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </button>
            <button className="footer-social-btn" onClick={openWhatsApp} aria-label="WhatsApp">
              <svg width="15" height="15" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.842L.057 23.427a.5.5 0 00.609.61l5.652-1.48A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.733 9.733 0 01-4.964-1.356l-.356-.213-3.688.966.983-3.596-.232-.37A9.733 9.733 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
              </svg>
            </button>
          </div>

          {/* Location block */}
          <div className="footer-location">
            <p className="footer-location-label">Based in</p>
            <p className="footer-location-text">Hyderabad, India 🇮🇳</p>
          </div>
        </div>

        {/* COLUMN 2 — Services */}
        <div className="footer-link-col">
          <span className="footer-col-label">Services</span>
          <a href="#services" className="footer-link">Web Design ↗</a>
          <a href="#services" className="footer-link">Development ↗</a>
          <a href="#services" className="footer-link">AI Solutions ↗</a>
          <a href="#services" className="footer-link">Branding ↗</a>
          <a href="#services" className="footer-link">UI/UX Design ↗</a>

          {/* Tech stack tags */}
          <div className="footer-stack">
            <p className="footer-stack-label">Built with</p>
            <div className="footer-stack-tags">
              {['React', 'Next.js', 'Tailwind', 'Node.js', 'Framer'].map((tag) => (
                <span key={tag} className="footer-stack-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* COLUMN 3 — Studio */}
        <div className="footer-link-col">
          <span className="footer-col-label">Studio</span>
          <a href="#work" className="footer-link">Portfolio ↗</a>
          <a href="#about" className="footer-link">About ↗</a>
          <a
            href="#contact-page"
            className="footer-link"
            onClick={(e) => { e.preventDefault(); window.location.hash = '#contact-page'; }}
          >
            Contact ↗
          </a>
          <a href="#process" className="footer-link">Process ↗</a>
          <a href="#blog" className="footer-link">Blog ↗</a>
        </div>

        {/* COLUMN 4 — Connect */}
        <div className="footer-link-col">
          <span className="footer-col-label">Connect</span>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link">Twitter ↗</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link">GitHub ↗</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-link">LinkedIn ↗</a>
          <a href="https://wa.me/916300814726" target="_blank" rel="noreferrer" className="footer-link">WhatsApp ↗</a>
          <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="footer-link">Dribbble ↗</a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom-bar">
        <span className="footer-copy">© {year} SHARVEX. All rights reserved.</span>
        <a href="mailto:keerthanjakkaraju14@gmail.com" className="footer-email-link">
          keerthanjakkaraju14@gmail.com
        </a>
        <span className="footer-built">Built with precision &amp; obsession.</span>
        <button className="footer-back-top" onClick={backToTop} aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path d="M12 4l-8 8h5v8h6v-8h5z" />
          </svg>
          <span>Back to top</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;

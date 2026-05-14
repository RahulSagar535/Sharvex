import "./AboutPage.css"; // All sc- sd- se- classes live here
import FinalCTA from './FinalCTA';



export default function ServicesPage() {
  return (
    <div className="about-page">
      <section className="sc-section about-grid">
        <div className="sc-hero">
          <div className="sc-hero-title">WHAT<br /><span className="line2">WE DO</span></div>
          <div className="sc-hero-right">
            <p>End-to-end capabilities for brands that want to move fast without breaking things.</p>
          </div>
        </div>
        <div className="sc-grid">
          {[
            { bg: "01", num: "01 / 06", title: <>Web<br/>Development</>,  desc: "From landing pages to full-scale web apps — we architect, build, and ship. Performance-first, device-agnostic, future-proof.",                                    pills: ["React", "Next.js", "Node", "Headless CMS"] },
            { bg: "02", num: "02 / 06", title: <>UI/UX<br/>Design</>,     desc: "User research, wire flows, and pixel-perfect interfaces. We design systems that scale — not just screens that look good in a Figma mockup.",                     pills: ["Figma", "Prototyping", "Design Systems"] },
            { bg: "03", num: "03 / 06", title: <>AI<br/>Integration</>,   desc: "We don't bolt AI onto things for show — we embed it where it creates real value. Custom agents, LLM APIs, and workflow automation built for your stack.",       pills: ["LLM APIs", "Agents", "Automation"] },
            { bg: "04", num: "04 / 06", title: <>Brand &<br/>Identity</>, desc: "Visual systems that hold across every surface and survive every trend. We build the kind of brand identity that becomes shorthand for quality.",                   pills: ["Logo", "Guidelines", "Motion", "Typography"] },
            { bg: "05", num: "05 / 06", title: <>SEO &<br/>Performance</>, desc: "Rankings don't happen by accident. We optimise Core Web Vitals, build technical SEO foundations, and set up analytics that actually tell you something useful.",   pills: ["Core Web Vitals", "Technical SEO", "Analytics"] },
            { bg: "06", num: "06 / 06", title: <>Motion &<br/>Animation</>, desc: "Static pages don't win awards. We craft scroll-driven animations, micro-interactions, and cinematic page transitions that make people stop and stare.",         pills: ["GSAP", "Framer Motion", "Lottie"] },
          ].map((cell, i) => (
            <div className="sc-cell" key={i}>
              <div className="sc-cell-bg">{cell.bg}</div>
              <div className="sc-cell-num">{cell.num}</div>
              <div className="sc-cell-title">{cell.title}</div>
              <div className="sc-cell-desc">{cell.desc}</div>
              <div className="sc-cell-pills">
                {cell.pills.map(p => <span className="pill" key={p}>{p}</span>)}
              </div>
              <div className="sc-cell-arrow">↗</div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

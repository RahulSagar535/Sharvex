import "./AboutPage.css";
import FinalCTA from './FinalCTA';

const MARQUEE_ITEMS = ["Hyderabad","·","UI/UX","·","Dev","·","AI","·","Brand","·","Strategy","·",
  "Hyderabad","·","UI/UX","·","Dev","·","AI","·","Brand","·","Strategy","·"];

export default function AboutPage() {
  return (
    <div className="about-page">

      {/* ══ ABOUT C — DIAGONAL SLASH ══ */}
      <section className="ac-section about-grid">
        <div className="ac-bg-word">STUDIO</div>

        <div className="ac-left">
          <div>
            <div className="ac-tag">About Sharvex</div>
            <div className="ac-headline">
              <span className="filled">WE</span>
              <span className="outline">BUILD</span>
              <span className="filled">WHAT</span>
              <span className="outline">OTHERS</span>
              <span className="filled">DREAM.</span>
            </div>
          </div>
          <div className="ac-marquee-wrap">
            <div className="ac-marquee">
              {MARQUEE_ITEMS.map((w, i) => <span key={i}>{w}</span>)}
            </div>
          </div>
        </div>

        <div className="ac-right">
          <p className="ac-pull">"Five people. One obsession — building things the internet hasn't seen before."</p>
          <p className="ac-body">We're not an agency. We're a <strong>specialist team</strong> — developers, designers, and strategists who took the leap to build a studio around one belief: that digital products should feel like they were made by humans who actually care.</p>
          <p className="ac-body">Every project gets our full attention. We don't split across 20 clients — we go <strong>deep on a few, and we deliver.</strong></p>
          <div className="ac-team-strip">
            {["Creative Direction","Frontend Engineering","UI/UX Design","AI & Backend","Brand Strategy"].map(role => (
              <div className="team-row" key={role}>
                <span className="team-role">{role}</span>
                <span className="team-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* ══ ABOUT E — BENTO ══ */}
      <section className="ae-section">
        <div className="ae-kicker">About Sharvex</div>
        <div className="ae-bento">
          <div className="ab ab-1">
            <div className="ab-title">BUILT<br /><span className="ghost">DIFFER</span><br />ENTLY.</div>
            <div className="ab-body">We're a <strong>five-person studio</strong> in Hyderabad with a single mandate: make the internet a more interesting place. We specialise in web development, UI/UX, and AI — and we approach every project like it's our best work yet.</div>
            <div className="ab-tag-cloud" style={{ marginTop: 28 }}>
              {["Web Dev","UI/UX","AI Integration","Brand","Strategy"].map(t => <span className="ab-tag" key={t}>{t}</span>)}
            </div>
          </div>
          <div className="ab ab-2 ab-dark">
            <div className="ab-mini-title">Projects shipped</div>
            <div className="ab-big-num">50+</div>
          </div>
          <div className="ab ab-3">
            <div className="ab-mini-title">Our approach</div>
            <div className="ab-value">"Radical transparency, zero bloat, and work that holds up under scrutiny."</div>
          </div>
          <div className="ab ab-4">
            <div className="ab-mini-title">Team size</div>
            <div className="ab-big-num">5</div>
            <div className="ab-big-label">Core members</div>
          </div>
          <div className="ab ab-5 ab-dark">
            <div className="ab-mini-title">Based in</div>
            <div className="ab-big-num" style={{ fontSize: "2.4rem" }}>HYD</div>
            <div className="ab-big-label">Hyderabad, India</div>
          </div>
          <div className="ab ab-6">
            <div className="ab-mini-title">Availability</div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:8 }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:"#22c55e", flexShrink:0 }} />
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.1rem", fontWeight:700, textTransform:"uppercase", letterSpacing:".04em" }}>Open for projects</div>
            </div>
            <div className="ab-big-label" style={{ marginTop:10 }}>2025 — limited slots</div>
          </div>
        </div>
      </section>


      {/* ══ SERVICES C — MAGAZINE GRID ══ */}
      
      <FinalCTA />
    </div>
  );
}

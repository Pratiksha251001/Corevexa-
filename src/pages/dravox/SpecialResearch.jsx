import { Link } from "react-router-dom";
import { ShieldCheck, Lock, ArrowRight } from "lucide-react";

const points = [
  "Advanced technical research",
  "Investigation technology innovation",
  "Digital forensics research",
  "Special-purpose software development",
];

function SpecialResearch() {
  return (
    <main className="dravox-page">
      <section className="dravox-hero">
        <div className="dravox-container">
          <span className="dravox-label">COREVEXA CORP TECHNOLOGY INITIATIVE</span>
          <h1>Special Operations Research</h1>
          <h2>Advanced Technical Research</h2>
          <p>Advanced technical research and investigation technology innovation.</p>
          <span className="dravox-powered">Powered by Corevexa Corp</span>
        </div>
      </section>

      <section className="dravox-section">
        <div className="dravox-container">
          <span className="dravox-label">ABOUT THIS DIVISION</span>
          <h2>Our Research Areas</h2>
          <p className="dravox-intro">We develop professional technology solutions with a focus on lawful use, responsible research and secure operations.</p>
        </div>
      </section>

      <section className="dravox-section dravox-dark-section">
        <div className="dravox-container">
          <span className="dravox-label">CAPABILITIES</span>
          <h2>Our Research Areas</h2>
          <div className="dravox-grid">
            {points.map((point) => (
              <div className="dravox-point" key={point}><ShieldCheck size={22} /><p>{point}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="dravox-section">
        <div className="dravox-container dravox-governance">
          <Lock size={35} />
          <div>
            <span className="dravox-label">RESPONSIBLE USE & GOVERNANCE</span>
            <h2>Responsible Technology Practices</h2>
            <p>Lawful purpose, authorized environments, documented scope, privacy safeguards and reviewable outputs.</p>
          </div>
        </div>
      </section>

      <section className="dravox-cta">
        <div className="dravox-container">
          <h2>Discuss Your Requirements</h2>
          <p>Connect with Corevexa Corp to discuss authorized professional technology requirements and collaboration opportunities.</p>
          <Link to="/contact" className="dravox-button">Submit a Research Collaboration Enquiry <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}

export default SpecialResearch;

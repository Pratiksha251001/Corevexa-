import { Link } from "react-router-dom";
import { ShieldCheck, Lock, ArrowRight } from "lucide-react";

const points = [
  "Digital intelligence research",
  "OSINT technology development using lawful and public sources",
  "Digital information analysis",
  "Investigation workflow solutions",
  "Intelligence data organization",
];

function CyberIntelligence() {
  return (
    <main className="dravox-page">
      <section className="dravox-hero">
        <div className="dravox-container">
          <span className="dravox-label">COREVEXA CORP TECHNOLOGY INITIATIVE</span>
          <h1>Cyber Intelligence Unit</h1>
          <h2>Digital Intelligence Research</h2>
          <p>Digital intelligence research and technology development for authorized professional contexts.</p>
          <span className="dravox-powered">Powered by Corevexa Corp</span>
        </div>
      </section>

      <section className="dravox-section">
        <div className="dravox-container">
          <span className="dravox-label">ABOUT THIS DIVISION</span>
          <h2>Our Capability Areas</h2>
          <p className="dravox-intro">
            We develop professional technology solutions with a focus on lawful use,
            responsible research and secure operations.
          </p>
        </div>
      </section>

      <section className="dravox-section dravox-dark-section">
        <div className="dravox-container">
          <span className="dravox-label">CAPABILITIES</span>
          <h2>Our Capability Areas</h2>
          <div className="dravox-grid">
            {points.map((point) => (
              <div className="dravox-point" key={point}>
                <ShieldCheck size={22} /><p>{point}</p>
              </div>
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
            <p>Source provenance, lawful collection, privacy safeguards, access control, audit logs and human review.</p>
          </div>
        </div>
      </section>

      <section className="dravox-cta">
        <div className="dravox-container">
          <h2>Discuss Your Requirements</h2>
          <p>Connect with Corevexa Corp to discuss authorized professional technology requirements and collaboration opportunities.</p>
          <Link to="/contact" className="dravox-button">Enquire About Intelligence Workflow Technology <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}

export default CyberIntelligence;

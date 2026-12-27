import { Link } from "react-router-dom";
import { ShieldCheck, Lock, ArrowRight } from "lucide-react";

const capabilities = [
  "Digital evidence organization and lifecycle tracking",
  "Case and investigation workflow systems",
  "Technical analysis support tools",
  "Investigation reporting systems",
  "Digital forensics research and tooling",
];

const engagementSteps = [
  "Initial discovery and discussion",
  "Requirements understanding",
  "Authorization and scope definition",
  "Solution design",
  "Controlled implementation",
];

function DigitalInvestigation() {
  return (
    <main className="research-page">
      <section className="research-hero">
        <div className="research-container">
          <span className="research-tag">
            DIGITAL FORENSICS & INVESTIGATION
          </span>
          <h1>Digital Forensics & Investigation Technology</h1>
          <p>
            Technology-oriented investigation solutions for authorized
            organizations, supporting digital evidence management, technical
            analysis and structured investigative workflows.
          </p>
          <Link to="/contact" className="research-button">
            Discuss Your Requirements
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="research-section">
        <div className="research-container">
          <span className="research-tag">OUR APPROACH</span>
          <h2>Technology Supporting Lawful Investigations</h2>
          <p className="research-intro">
            Corevexa develops technology-oriented investigation solutions to
            assist authorized organizations with digital evidence management,
            technical analysis and structured investigative workflows.
          </p>
        </div>
      </section>

      <section className="research-section research-dark">
        <div className="research-container">
          <span className="research-tag">CAPABILITY AREAS</span>
          <h2>Our Investigation Technology Capabilities</h2>

          <div className="research-grid">
            {capabilities.map((item, index) => (
              <div className="research-card" key={index}>
                <ShieldCheck size={30} />
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="research-section">
        <div className="research-container research-governance">
          <Lock size={38} />
          <div>
            <span className="research-tag">PRIVACY & GOVERNANCE</span>
            <h2>Responsible Investigation Practices</h2>
            <p>
              Our approach emphasizes lawful access, authorized data sources,
              privacy protection, role-based access controls, evidence
              integrity and auditability.
            </p>
          </div>
        </div>
      </section>

      <section className="research-section research-dark">
        <div className="research-container">
          <span className="research-tag">ENGAGEMENT PROCESS</span>
          <h2>How We Work</h2>

          <div className="research-method-grid">
            {engagementSteps.map((step, index) => (
              <div className="research-method-card" key={index}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="research-cta">
        <div className="research-container">
          <span className="research-tag">WORK WITH COREVEXA</span>
          <h2>Discuss Your Investigation and Forensics Requirements.</h2>
          <p>
            Connect with our team to discuss authorized requirements, solution
            scope and controlled implementation.
          </p>
          <Link to="/contact" className="research-button">
            Submit an Enquiry
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default DigitalInvestigation;

import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Search,
  Bug,
  Network,
  FileSearch,
  Cpu,
  Code2,
  Database,
  ArrowRight,
} from "lucide-react";

const researchAreas = [
  {
    icon: Code2,
    title: "Application Security Research",
    description:
      "Research focused on application security and secure software development.",
  },
  {
    icon: Bug,
    title: "Malware Analysis & Reverse Engineering",
    description: "Technical study of malicious software and software behavior.",
  },
  {
    icon: ShieldCheck,
    title: "Vulnerability Research",
    description: "Study and analysis of software and system vulnerabilities.",
  },
  {
    icon: FileSearch,
    title: "Digital Forensics Research",
    description:
      "Research into digital evidence, forensic methods and investigation tools.",
  },
  {
    icon: Search,
    title: "Threat Intelligence",
    description: "Research and analysis of emerging digital threats.",
  },
  {
    icon: Network,
    title: "Network Security Research",
    description:
      "Research focused on network security technologies and protection.",
  },
  {
    icon: Cpu,
    title: "Security Automation",
    description: "Development of technology that supports security workflows.",
  },
  {
    icon: Database,
    title: "Investigation Technology Development",
    description:
      "Research and development of investigation-focused software solutions.",
  },
];

const methodology = [
  "Define the research question.",
  "Use lawful and authorized datasets and environments.",
  "Conduct controlled technical analysis.",
  "Document research findings.",
  "Validate conclusions.",
  "Share responsible recommendations.",
];

const outputs = [
  "Technical Articles",
  "Internal Research Notes",
  "Software Prototypes",
  "Research Tools",
  "Responsible Disclosures",
  "Collaboration Reports",
];

function Research() {
  return (
    <main className="research-page">
      <section className="research-hero">
        <div className="research-container">
          <span className="research-tag">COREVEXA RESEARCH</span>
          <h1>
            Researching Vulnerabilities.
            <span> Advancing Digital Security.</span>
          </h1>
          <p>
            We focus on emerging digital threats, software vulnerabilities,
            security technologies and modern cybersecurity challenges through
            structured research and responsible innovation.
          </p>
          <Link to="/contact" className="research-button">
            Explore Research
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="research-section">
        <div className="research-container">
          <span className="research-tag">RESEARCH & INNOVATION</span>
          <h2>Exploring Modern Cybersecurity Challenges</h2>
          <p className="research-intro">
            Our research approach combines technical analysis, security-focused
            development and responsible investigation of emerging technology
            challenges.
          </p>
        </div>
      </section>

      <section className="research-section research-dark">
        <div className="research-container">
          <span className="research-tag">OUR RESEARCH AREAS</span>
          <h2>Areas of Technical Research</h2>

          <div className="research-grid">
            {researchAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="research-card" key={index}>
                  <Icon size={32} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>

          <Link
            to="/research/digital-investigation"
            className="research-text-link"
          >
            Explore Digital Forensics & Investigation Technology
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="research-section">
        <div className="research-container">
          <span className="research-tag">OUR METHODOLOGY</span>
          <h2>A Structured Research Process</h2>

          <div className="research-method-grid">
            {methodology.map((step, index) => (
              <div className="research-method-card" key={index}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="research-section research-dark">
        <div className="research-container">
          <span className="research-tag">RESEARCH OUTPUTS</span>
          <h2>From Research to Practical Knowledge</h2>

          <div className="research-output-grid">
            {outputs.map((item, index) => (
              <div className="research-output" key={index}>
                <FileSearch size={22} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="research-cta">
        <div className="research-container">
          <span className="research-tag">WORK WITH COREVEXA</span>
          <h2>Let's Explore New Research Possibilities.</h2>
          <p>
            Connect with our team for research collaboration, technical
            discussions and professional enquiries.
          </p>
          <Link to="/contact" className="research-button">
            Research Collaboration
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Research;

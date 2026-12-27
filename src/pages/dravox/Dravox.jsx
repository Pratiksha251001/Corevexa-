import { Link } from "react-router-dom";
import { ShieldCheck, Search, Database, Cpu, ArrowRight } from "lucide-react";

const divisions = [
  {
    title: "Cyber Intelligence Unit",
    path: "/dravox/cyber-intelligence",
    icon: Search,
    description:
      "Digital intelligence research and information analysis for authorized professional environments.",
  },
  {
    title: "Digital Investigation Systems",
    path: "/dravox/investigation-systems",
    icon: Database,
    description:
      "Software systems for investigation management and digital evidence organization.",
  },
  {
    title: "Security Operations",
    path: "/dravox/security-operations",
    icon: ShieldCheck,
    description:
      "Security research, authorized assessments and incident response technology.",
  },
  {
    title: "Special Operations Research",
    path: "/dravox/special-research",
    icon: Cpu,
    description:
      "Advanced technical research and specialized investigation software development.",
  },
];

function Dravox() {
  return (
    <main className="dravox-page">
      <section className="dravox-hero">
        <div className="dravox-container">
          <span className="dravox-label">
            COREVEXA CORP TECHNOLOGY INITIATIVE
          </span>
          <h1>DRAVOX</h1>
          <h2>Cyber Intelligence & Special Operations</h2>
          <h3>Intelligence Through Technology.</h3>
          <p>
            DRAVOX is an investigation technology and cybersecurity initiative
            powered by Corevexa Corp.
          </p>
          <span className="dravox-powered">Powered by Corevexa Corp</span>
        </div>
      </section>

      <section className="dravox-section">
        <div className="dravox-container">
          <span className="dravox-label">ABOUT DRAVOX</span>
          <h2>Our Purpose</h2>
          <p className="dravox-intro">
            We develop investigation-focused software, cybersecurity tools and
            intelligence-oriented technology for authorized professional
            environments.
          </p>
        </div>
      </section>

      <section className="dravox-section dravox-dark-section">
        <div className="dravox-container">
          <span className="dravox-label">OUR DIVISIONS</span>
          <h2>Four Specialized Divisions</h2>
          <div className="dravox-grid">
            {divisions.map((item) => {
              const Icon = item.icon;
              return (
                <Link to={item.path} className="dravox-card" key={item.path}>
                  <Icon size={34} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>
                    Explore Division <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="dravox-bottom-grid">
        <section className="dravox-section dravox-identity">
          <div className="dravox-container">
            <h2>Powered by Corevexa Corp</h2>
            <p>
              DRAVOX is a dedicated technology initiative of Corevexa Corp. It
              is not a government cyber cell, law-enforcement agency or
              government organization.
            </p>
          </div>
        </section>

        <section className="dravox-cta">
          <div className="dravox-container">
            <h2>Explore Technology with DRAVOX</h2>
            <p>
              Connect with Corevexa Corp to discuss professional technology
              requirements.
            </p>
            <Link to="/contact" className="dravox-button">
              Contact Corevexa <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dravox;

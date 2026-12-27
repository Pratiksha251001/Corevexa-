import { Link } from "react-router-dom";
import {
  Building2,
  Code2,
  Server,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const serviceCategories = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Custom software, ERP, CRM, and LMS solutions shaped around your business requirements.",
    to: "/services/software-development",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Web applications, frontend and backend development, APIs, and business portals.",
    to: "/services/web-development",
  },
  {
    number: "03",
    title: "Cybersecurity Services",
    description:
      "Authorized security assessments, penetration testing, vulnerability research, and consulting.",
    to: "/services/cybersecurity",
  },
  {
    number: "04",
    title: "IT Infrastructure Solutions",
    description:
      "Servers, networks, cloud infrastructure, deployment, and maintenance.",
    to: "/services/it-infrastructure",
  },
  {
    number: "05",
    title: "Technology Research & Innovation",
    description:
      "Security research, investigation software, automation, and technology integration.",
    to: "/services/research-innovation",
  },
];

const engagementSteps = [
  "Requirement discovery",
  "Scope definition",
  "Proposal",
  "Design and architecture",
  "Development or assessment",
  "QA and validation",
  "Delivery",
  "Ongoing support",
];

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="container services-hero-content">
          <div>
            <p className="services-label">COREVEXA SERVICES</p>
            <h1>Complete IT Solutions. One Technology Partner.</h1>
            <p className="services-hero-description">
              Integrated services across software engineering, enterprise
              applications, digital platforms, cybersecurity, and IT
              infrastructure.
            </p>
            <div className="services-hero-actions">
              <a href="#service-categories" className="btn btn-primary">
                Explore Services
              </a>
              <Link to="/contact" className="btn btn-secondary">
                Discuss Your Requirements
              </Link>
            </div>
          </div>

          <div className="services-hero-highlights" aria-label="Service areas">
            <div className="services-hero-highlight">
              <Code2 aria-hidden="true" />
              <span>Software engineering</span>
            </div>
            <div className="services-hero-highlight">
              <Building2 aria-hidden="true" />
              <span>Enterprise applications</span>
            </div>
            <div className="services-hero-highlight">
              <ShieldCheck aria-hidden="true" />
              <span>Cybersecurity</span>
            </div>
            <div className="services-hero-highlight">
              <Server aria-hidden="true" />
              <span>IT infrastructure</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-catalog" id="service-categories">
        <div className="container">
          <div className="services-section-heading">
            <p className="services-label">WHAT WE DO</p>
            <h2>Explore Our Services</h2>
            <p>
              Choose a service area to learn how it can support your
              organization’s technology needs.
            </p>
          </div>

          <div className="service-category-grid">
            {serviceCategories.map((service) => (
              <article className="service-category-card" key={service.number}>
                <span className="service-category-number">
                  {service.number}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to={service.to}>
                  Explore service{" "}
                  <span aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="engagement-section">
        <div className="container">
          <div className="services-section-heading">
            <p className="services-label">HOW WE WORK</p>
            <h2>A Clear Path from Idea to Delivery</h2>
            <p>
              Each engagement is shaped around its requirements, scope, and
              agreed outcomes.
            </p>
          </div>

          <ol className="engagement-grid">
            {engagementSteps.map((step, index) => (
              <li className="engagement-step" key={step}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="services-contact">
        <div className="container services-contact-content">
          <div>
            <p className="services-label">LET’S WORK TOGETHER</p>
            <h2>Have a Technology Challenge?</h2>
            <p>Tell us what you’re looking to build, improve, or assess.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;

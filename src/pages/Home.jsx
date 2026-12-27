import { Link } from "react-router-dom";
import heroImage from "../assets/heroimg.png";

const capabilities = [
  {
    number: "01",
    title: "Software Engineering",
    description: "Custom enterprise applications and digital platforms.",
    to: "/services/software-development",
  },
  {
    number: "02",
    title: "Cybersecurity",
    description: "Authorized security assessments and digital protection.",
    to: "/services/cybersecurity",
  },
  {
    number: "03",
    title: "Security Research",
    description: "Research, vulnerability analysis, and security innovation.",
    to: "/research",
  },
  {
    number: "04",
    title: "IT Infrastructure",
    description: "Modern infrastructure and technology integration.",
    to: "/services/it-infrastructure",
  },
];

const services = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Custom software and enterprise applications shaped around business needs.",
    to: "/services/software-development",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Responsive websites, web applications, APIs, and business platforms.",
    to: "/services/web-development",
  },
  {
    number: "03",
    title: "Cybersecurity Services",
    description:
      "Authorized assessments, vulnerability research, and security guidance.",
    to: "/services/cybersecurity",
  },
  {
    number: "04",
    title: "IT Infrastructure Solutions",
    description:
      "Infrastructure setup, deployment, integration, and maintenance.",
    to: "/services/it-infrastructure",
  },
  {
    number: "05",
    title: "Technology Research & Innovation",
    description:
      "Applied research, investigation technology, automation, and integration.",
    to: "/services/research-innovation",
  },
];

const assessments = [
  {
    title: "Web Application Security",
    description: "Review authorized web applications for security weaknesses.",
    to: "/security-assessment/web-security",
  },
  {
    title: "Network Security",
    description:
      "Assess network configurations, exposure, and access controls.",
    to: "/security-assessment/network-security",
  },
  {
    title: "IT Infrastructure",
    description:
      "Review server configuration and infrastructure security controls.",
    to: "/security-assessment/infrastructure",
  },
  {
    title: "Mobile Application Security",
    description:
      "Evaluate mobile app data handling, access, and communication.",
    to: "/security-assessment/mobile-security",
  },
  {
    title: "Cloud Security",
    description:
      "Review cloud identity, storage, and environment configuration.",
    to: "/security-assessment/cloud-security",
  },
  {
    title: "Vulnerability Assessment & Penetration Testing",
    description: "Identify and validate issues within an authorized scope.",
    to: "/security-assessment/vapt",
  },
];

const expertiseAreas = [
  "Application and platform engineering",
  "Security-first development workflows",
  "Infrastructure and technology integration",
  "Research and investigation technology",
];

const approachSteps = [
  "Understand business requirements",
  "Design scalable technology architecture",
  "Develop intelligent digital solutions",
  "Implement security-first workflows",
  "Test, optimize, and maintain systems",
  "Support long-term digital transformation",
];

function Home() {
  return (
    <main className="home-page">
      <section
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 27, 42, 0.5), rgba(13, 27, 42, 0.5)), url(${heroImage})`,
        }}
      >
        <div className="container hero-content">
          <p className="hero-label">WELCOME TO COREVEXA CORP</p>
          <h1>
            Engineering the Future of Technology.
            <span> Strengthening the Foundations of Digital Security.</span>
          </h1>
          <p className="hero-description">
            Corevexa is a technology-driven IT solutions and cybersecurity
            organization delivering software engineering, enterprise technology,
            digital security research, and intelligent investigation solutions.
          </p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary">
              Explore Our Services
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Discover Corevexa
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-content">
          <div>
            <p className="section-label">WHO WE ARE</p>
            <h2 className="section-title">
              Beyond Technology.
              <span> Beyond Security.</span>
            </h2>
          </div>
          <div>
            <p className="description">
              Corevexa Corp brings software engineering, cybersecurity,
              research, and infrastructure together to help organizations build
              intelligent technology for a connected world.
            </p>
            <p className="description">
              Our approach focuses on practical engineering, security-minded
              development, and technology solutions shaped around real
              requirements.
            </p>
            <Link to="/about" className="text-link">
              Discover Corevexa →
            </Link>
          </div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">CORE CAPABILITIES</p>
            <h2 className="section-title">
              Technology Built Around Your Future
            </h2>
          </div>
          <div className="home-card-grid capability-grid">
            {capabilities.map((capability) => (
              <Link
                className="home-card capability-card"
                key={capability.number}
                to={capability.to}
              >
                <span className="card-number">{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <span className="card-link">Explore capability →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">WHAT WE DO</p>
            <h2 className="section-title">Our Services</h2>
            <p className="description" style={{ color: "#ffffff" }}>
              Connected technology services to support business needs and
              digital transformation.
            </p>
          </div>
          <div className="home-card-grid services-grid">
            {services.map((service) => (
              <article className="home-card service-card" key={service.number}>
                <span className="card-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to={service.to} className="card-link">
                  Explore Service →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section assessment-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">SECURITY ASSESSMENT</p>
            <h2 className="section-title">
              Understand Risk. Strengthen Security.
            </h2>
            <p className="description">
              Explore assessment options for authorized applications, networks,
              and infrastructure.
            </p>
          </div>
          <div className="home-card-grid assessment-grid">
            {assessments.map((assessment) => (
              <Link
                className="home-card assessment-card"
                key={assessment.to}
                to={assessment.to}
              >
                <h3>{assessment.title}</h3>
                <p>{assessment.description}</p>
                <span className="card-link">Learn more →</span>
              </Link>
            ))}
          </div>
          <Link
            to="/security-assessment"
            className="btn btn-secondary section-button"
          >
            Explore Security Assessment
          </Link>
        </div>
      </section>

      <section className="section expertise-section">
        <div className="container expertise-content">
          <div>
            <p className="section-label">TECHNOLOGY EXPERTISE</p>
            <h2 className="section-title">
              Engineering Capabilities for Real-World Needs
            </h2>
            <p className="description">
              Technology choices are matched to project requirements and the
              capabilities needed for each engagement.
            </p>
          </div>
          <ul className="expertise-list">
            {expertiseAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section research-dravox-section">
        <div className="container research-dravox-grid">
          <section className="home-card research-panel">
            <p className="section-label">RESEARCH & INTELLIGENCE</p>
            <h2 className="section-title">
              Researching Challenges. Advancing Technology.
            </h2>
            <p className="description">
              Explore Corevexa’s focus on security research, vulnerability
              analysis, digital forensics, threat intelligence, and
              investigation technology development.
            </p>
            <Link to="/research" className="btn btn-primary">
              Explore Research
            </Link>
          </section>

          <section className="home-card dravox-panel">
            <p className="section-label">A COREVEXA TECHNOLOGY INITIATIVE</p>
            <h2 className="section-title">DRAVOX</h2>
            <p className="description">
              DRAVOX focuses on cyber intelligence and investigation technology
              for authorized professional environments. It is a technology
              initiative under Corevexa Corp.
            </p>
            <Link to="/dravox" className="btn btn-secondary">
              Discover DRAVOX
            </Link>
          </section>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">OUR APPROACH</p>
            <h2 className="section-title">
              From Requirements to Reliable Delivery
            </h2>
          </div>
          <ol className="approach-grid">
            {approachSteps.map((step, index) => (
              <li className="approach-card" key={step}>
                <span className="card-number">
                  <span>{"0" + (index + 1)}</span>
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section ecosystem-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">TECHNOLOGY ECOSYSTEM</p>
            <h2 className="section-title">
              Practical Collaboration, Clearly Represented
            </h2>
          </div>
          <div className="ecosystem-grid">
            <article className="home-card">
              <h3>Supported Technology</h3>
              <p>
                Technology is selected to fit the project and confirmed delivery
                capabilities. Contact our team to discuss specific platform
                requirements.
              </p>
            </article>
            <article className="home-card">
              <h3>Partner Organizations</h3>
              <p>
                Organizations are identified as partners only when a genuine
                relationship exists and permission to display their details has
                been granted.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">WORK WITH US</p>
            <h2 className="section-title">
              Build Something Meaningful Together
            </h2>
            <p className="description">
              Explore partnership, technical collaboration, outsourcing, and
              career opportunities with Corevexa.
            </p>
          </div>
          <div className="work-links">
            <Link to="/partnerships" className="home-card">
              <h3>Partnerships</h3>
              <span className="card-link">Explore collaboration →</span>
            </Link>
            <Link to="/careers" className="home-card">
              <h3>Careers</h3>
              <span className="card-link">Explore opportunities →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta-section">
        <div className="container home-cta-content">
          <p className="section-label">CONTACT COREVEXA</p>
          <h2>Let’s Build Something Advanced.</h2>
          <p>
            Tell us about your technology requirements and start a conversation
            with our team.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;

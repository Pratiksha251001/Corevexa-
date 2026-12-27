import { Link } from "react-router-dom";
import aboutImage from "../assets/about.png";

const scopeAreas = [
  "Enterprise software engineering",
  "Cybersecurity and authorized penetration testing",
  "Digital investigation technology",
  "Security research and vulnerability analysis",
  "Web and application development",
  "IT infrastructure and deployment",
  "Business process automation",
  "Technology consulting and integration",
];

const infrastructureAreas = [
  "Development and testing environments",
  "Secure repositories, access control, and operational security",
  "Application development environments",
  "Database infrastructure",
  "Server and cloud deployment architecture",
  "Network security and monitoring",
  "Software quality assurance",
  "Documentation and project management",
];

function About() {
  return (
    <main className="about-page">
      <section className="about-section">
        <div className="container about-hero-container">
          <div className="about-hero-content">
            <p className="section-label">ABOUT COREVEXA CORP</p>
            <h1 className="main-title">
              Building Technology.
              <span> Creating Possibilities.</span>
            </h1>
            <p className="description">
              We believe intelligent engineering and responsible innovation can
              create a more secure and connected digital future.
            </p>
          </div>
          <img
            className="about-hero-image"
            src={aboutImage}
            alt="Illustration of Corevexa's technology capabilities"
          />
        </div>
      </section>

      {/*about intro section */}
      <section className="about-intro">
        <div className="container about-intro">
          <p className="section-label">WHO WE ARE</p>
          <h2 className="intro-title"> About Corevexa Corp </h2>
        </div>
        <div>
          <p className="description">
            Corevexa Corp is a technology-focused company committed to
            developing intelligent solutions for modern digital challenges.
          </p>
          <p className="description">
            Our focus includes software development, web technologies,
            cybersecurity, and IT infrastructure. We aim to bring practical
            engineering and forward-thinking approaches together to support
            businesses in an evolving digital world.
          </p>
          <p className="description">
            Through innovation, technical excellence, and a commitment to
            continuous improvement, we strive to help organizations build
            reliable and secure digital foundations.
          </p>
        </div>
      </section>

      {/* vision & mission */}
      <section className="about-vision">
        <div className="container">
          <div className="section-header">
            <p className="section-label">OUR PURPOSE</p>
            <h2 className="vision-title"> Vision and Mission</h2>
          </div>
          <div className="vision-mission">
            <div className="purpose-card">
              <div className="purpose1">01</div>

              <h3>Our Vision</h3>
              <p>
                To contribute to a future where technology makes businesses more
                intelligent, secure, efficient, and connected.
              </p>
            </div>

            <div className="purpose-card">
              <div className="purpose2">02</div>
              <h3>Our Mission</h3>
              <p>
                To develop thoughtful technology solutions through engineering,
                innovation, and responsible practices that address real-world
                challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-details-section about-scope">
        <div className="container">
          <div className="section-header">
            <p className="section-label">WHAT WE DO</p>
            <h2 className="section-title">Our Scope of Work</h2>
          </div>
          <div className="about-detail-grid">
            {scopeAreas.map((area, index) => (
              <article className="about-detail-card" key={area}>
                <span>{"0" + (index + 1)}</span>
                <h3>{area}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-details-section about-infrastructure">
        <div className="container">
          <div className="section-header">
            <p className="section-label">HOW WE WORK</p>
            <h2 className="section-title">Infrastructure & Workflow</h2>
          </div>
          <div className="about-detail-grid">
            {infrastructureAreas.map((area, index) => (
              <article className="about-detail-card" key={area}>
                <span>{"0" + (index + 1)}</span>
                <h3>{area}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">WHAT GUIDES US</p>
            <h2 className="section-title">Our Core Values</h2>
            <p className="description">
              The principles that guide how we think, build, collaborate, and
              deliver.
            </p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h3>Innovation</h3>
              <p>
                Exploring better ideas and practical approaches to solve
                evolving challenges.
              </p>
            </div>

            <div className="value-card">
              <h3>Integrity</h3>
              <p>
                Acting responsibly, communicating honestly, and building trust.
              </p>
            </div>

            <div className="value-card">
              <h3>Excellence</h3>
              <p>
                Paying attention to quality, reliability, and continuous
                improvement.
              </p>
            </div>

            <div className="value-card">
              <h3>Security</h3>
              <p>
                Keeping protection and responsible technology practices in
                focus.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;

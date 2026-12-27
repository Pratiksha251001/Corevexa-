import { Link } from "react-router-dom";
import image from "../../assets/tech.png";

function TechnologyResearch() {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-content">
          <div>
            <p className="service-detail-label">
              TECHNOLOGY RESEARCH &amp; INNOVATION
            </p>
            <h1>Applied Research for Practical Technology Challenges</h1>
            <p className="service-detail-intro">
              Research and development focused on practical technology
              challenges and innovative software solutions.
            </p>
            <div className="service-detail-actions">
              <Link to="/contact" className="btn btn-primary">
                Discuss a Collaboration
              </Link>
              <Link to="/services" className="btn btn-secondary">
                All Services
              </Link>
            </div>
          </div>
          <img
            className="service-detail-hero-image"
            src={image}
            alt="Technology research illustration"
          />
        </div>
      </section>

      <section className="service-detail-offerings">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">FOCUS AREAS</p>
            <h2>Explore Research and Innovation</h2>
          </div>
          <div className="service-detail-card-grid">
            <article className="service-detail-card">
              <span>01</span>
              <h3>Software Research and Development</h3>
            </article>
            <article className="service-detail-card">
              <span>02</span>
              <h3>Security Research</h3>
            </article>
            <article className="service-detail-card">
              <span>03</span>
              <h3>Investigation Software Development</h3>
            </article>
            <article className="service-detail-card">
              <span>04</span>
              <h3>Intelligence Technology Research</h3>
            </article>
            <article className="service-detail-card">
              <span>05</span>
              <h3>Automation and Integration</h3>
            </article>
            <article className="service-detail-card">
              <span>06</span>
              <h3>Emerging Technology Exploration</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="service-detail-workflow">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">OUR APPROACH</p>
            <h2>From Research Question to Prototype</h2>
          </div>
          <ol className="service-detail-steps">
            <li>
              <span>01</span>
              <h3>Problem definition</h3>
            </li>
            <li>
              <span>02</span>
              <h3>Literature and technology review</h3>
            </li>
            <li>
              <span>03</span>
              <h3>Hypothesis and scope</h3>
            </li>
            <li>
              <span>04</span>
              <h3>Prototype</h3>
            </li>
            <li>
              <span>05</span>
              <h3>Controlled evaluation</h3>
            </li>
            <li>
              <span>06</span>
              <h3>Documentation</h3>
            </li>
            <li>
              <span>07</span>
              <h3>Next-step recommendations</h3>
            </li>
          </ol>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <p className="service-detail-label">LET’S TALK</p>
          <h2>Have a research or innovation idea?</h2>
          <p>
            Discuss a research question, prototype, or technology collaboration.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Discuss a Collaboration
          </Link>
        </div>
      </section>
    </main>
  );
}

export default TechnologyResearch;

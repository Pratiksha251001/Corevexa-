import { Link } from "react-router-dom";
import image from "../../assets/itinfra.png";

function ITInfrastructure() {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-content">
          <div>
            <p className="service-detail-label">IT INFRASTRUCTURE</p>
            <h1>Reliable Infrastructure for Connected Operations</h1>
            <p className="service-detail-intro">
              Infrastructure setup, deployment, integration, and ongoing
              technical support for organizations.
            </p>
            <div className="service-detail-actions">
              <Link to="/contact" className="btn btn-primary">
                Discuss Requirements
              </Link>
              <Link to="/services" className="btn btn-secondary">
                All Services
              </Link>
            </div>
          </div>
          <img
            className="service-detail-hero-image"
            src={image}
            alt="IT infrastructure illustration"
          />
        </div>
      </section>

      <section className="service-detail-offerings">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">INFRASTRUCTURE SERVICES</p>
            <h2>Plan, Deploy, and Support Your Environment</h2>
          </div>
          <div className="service-detail-card-grid">
            <article className="service-detail-card">
              <span>01</span>
              <h3>Server Setup and Configuration</h3>
            </article>
            <article className="service-detail-card">
              <span>02</span>
              <h3>Network Infrastructure</h3>
            </article>
            <article className="service-detail-card">
              <span>03</span>
              <h3>Database Deployment</h3>
            </article>
            <article className="service-detail-card">
              <span>04</span>
              <h3>Cloud Infrastructure</h3>
            </article>
            <article className="service-detail-card">
              <span>05</span>
              <h3>Development Environment Setup</h3>
            </article>
            <article className="service-detail-card">
              <span>06</span>
              <h3>System Administration</h3>
            </article>
            <article className="service-detail-card">
              <span>07</span>
              <h3>Deployment and Maintenance</h3>
            </article>
            <article className="service-detail-card">
              <span>08</span>
              <h3>Infrastructure Security</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="service-detail-workflow">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">OUR APPROACH</p>
            <h2>Infrastructure Delivery Workflow</h2>
          </div>
          <ol className="service-detail-steps">
            <li>
              <span>01</span>
              <h3>Requirements and environment review</h3>
            </li>
            <li>
              <span>02</span>
              <h3>Architecture</h3>
            </li>
            <li>
              <span>03</span>
              <h3>Configuration</h3>
            </li>
            <li>
              <span>04</span>
              <h3>Security controls</h3>
            </li>
            <li>
              <span>05</span>
              <h3>Deployment</h3>
            </li>
            <li>
              <span>06</span>
              <h3>Validation</h3>
            </li>
            <li>
              <span>07</span>
              <h3>Documentation</h3>
            </li>
            <li>
              <span>08</span>
              <h3>Ongoing support</h3>
            </li>
          </ol>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <p className="service-detail-label">LET’S TALK</p>
          <h2>Planning an infrastructure project?</h2>
          <p>
            Discuss your infrastructure requirements and support needs with our
            team.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Discuss Requirements
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ITInfrastructure;

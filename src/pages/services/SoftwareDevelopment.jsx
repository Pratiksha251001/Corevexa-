import { Link } from "react-router-dom";
import image from "../../assets/sde.png";

function SoftwareDevelopment() {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-content">
          <div>
            <p className="service-detail-label">SOFTWARE DEVELOPMENT</p>
            <h1>Custom Software Built Around Your Business</h1>
            <p className="service-detail-intro">
              Custom software solutions designed around specific business
              operations and requirements.
            </p>
            <div className="service-detail-actions">
              <Link to="/contact" className="btn btn-primary">
                Request a Consultation
              </Link>
              <Link to="/services" className="btn btn-secondary">
                All Services
              </Link>
            </div>
          </div>
          <img
            className="service-detail-hero-image"
            src={image}
            alt="Software development illustration"
          />
        </div>
      </section>

      <section className="service-detail-offerings">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">SOLUTION CATEGORIES</p>
            <h2>Software for the Way You Work</h2>
          </div>
          <div className="service-detail-card-grid">
            <article className="service-detail-card">
              <span>01</span>
              <h3>Custom Software Development</h3>
              <p>
                Purpose-built applications shaped around your organization's
                workflows.
              </p>
            </article>
            <article className="service-detail-card">
              <span>02</span>
              <h3>ERP Software Development</h3>
              <p>
                Solutions for operations, finance, inventory, and
                administration.
              </p>
            </article>
            <article className="service-detail-card">
              <span>03</span>
              <h3>CRM Software Development</h3>
              <p>
                Tools for customer data, lead tracking, and sales workflows.
              </p>
            </article>
            <article className="service-detail-card">
              <span>04</span>
              <h3>LMS Software Development</h3>
              <p>
                Platforms for course delivery, student management, assessments,
                and progress tracking.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="service-detail-workflow">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">OUR APPROACH</p>
            <h2>A Structured Software Delivery Approach</h2>
          </div>
          <ol className="service-detail-steps">
            <li>
              <span>01</span>
              <h3>Requirements analysis</h3>
            </li>
            <li>
              <span>02</span>
              <h3>Solution architecture</h3>
            </li>
            <li>
              <span>03</span>
              <h3>UX/UI design</h3>
            </li>
            <li>
              <span>04</span>
              <h3>Development</h3>
            </li>
            <li>
              <span>05</span>
              <h3>Testing</h3>
            </li>
            <li>
              <span>06</span>
              <h3>Deployment</h3>
            </li>
            <li>
              <span>07</span>
              <h3>Documentation</h3>
            </li>
            <li>
              <span>08</span>
              <h3>Maintenance</h3>
            </li>
          </ol>
        </div>
      </section>

      <section className="service-detail-extra">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">PROJECT DETAILS</p>
            <h2>Project Deliverables</h2>
            <p>
              Deliverables are agreed and confirmed for each project. They may
              include:
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Application modules</li>
            <li>Administrative dashboards</li>
            <li>Database design</li>
            <li>Integrations</li>
            <li>Documentation and handover</li>
          </ul>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <p className="service-detail-label">LET’S TALK</p>
          <h2>Need a custom software solution?</h2>
          <p>
            Request a consultation to discuss your software development
            requirements.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Request a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}

export default SoftwareDevelopment;

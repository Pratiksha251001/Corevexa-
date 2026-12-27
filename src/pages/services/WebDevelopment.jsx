import { Link } from "react-router-dom";
import image from "../../assets/web.png";

function WebDevelopment() {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-content">
          <div>
            <p className="service-detail-label">WEB DEVELOPMENT</p>
            <h1>Responsive Web Solutions for Business</h1>
            <p className="service-detail-intro">
              Responsive, maintainable web solutions built around business and
              user requirements.
            </p>
            <div className="service-detail-actions">
              <Link to="/contact" className="btn btn-primary">
                Discuss Your Project
              </Link>
              <Link to="/services" className="btn btn-secondary">
                All Services
              </Link>
            </div>
          </div>
          <img
            className="service-detail-hero-image"
            src={image}
            alt="Web development illustration"
          />
        </div>
      </section>

      <section className="service-detail-offerings">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">WEB ENGINEERING SERVICES</p>
            <h2>From Websites to Business Platforms</h2>
          </div>
          <div className="service-detail-card-grid">
            <article className="service-detail-card">
              <span>01</span>
              <h3>Web Application Development</h3>
            </article>
            <article className="service-detail-card">
              <span>02</span>
              <h3>Frontend Development</h3>
            </article>
            <article className="service-detail-card">
              <span>03</span>
              <h3>Backend Development</h3>
            </article>
            <article className="service-detail-card">
              <span>04</span>
              <h3>Full-Stack Development</h3>
            </article>
            <article className="service-detail-card">
              <span>05</span>
              <h3>Responsive Website Development</h3>
            </article>
            <article className="service-detail-card">
              <span>06</span>
              <h3>API Development and Integration</h3>
            </article>
            <article className="service-detail-card">
              <span>07</span>
              <h3>Database Architecture</h3>
            </article>
            <article className="service-detail-card">
              <span>08</span>
              <h3>E-commerce Development</h3>
            </article>
            <article className="service-detail-card">
              <span>09</span>
              <h3>Business Portals and Management Dashboards</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="service-detail-workflow">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">OUR APPROACH</p>
            <h2>Web Engineering Workflow</h2>
          </div>
          <ol className="service-detail-steps">
            <li>
              <span>01</span>
              <h3>Discovery</h3>
            </li>
            <li>
              <span>02</span>
              <h3>Information architecture</h3>
            </li>
            <li>
              <span>03</span>
              <h3>Wireframes</h3>
            </li>
            <li>
              <span>04</span>
              <h3>Interface design</h3>
            </li>
            <li>
              <span>05</span>
              <h3>Frontend and backend development</h3>
            </li>
            <li>
              <span>06</span>
              <h3>Integration</h3>
            </li>
            <li>
              <span>07</span>
              <h3>Testing</h3>
            </li>
            <li>
              <span>08</span>
              <h3>Deployment and support</h3>
            </li>
          </ol>
        </div>
      </section>

      <section className="service-detail-extra">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">PROJECT DETAILS</p>
            <h2>Quality Considerations</h2>
          </div>
          <ul className="service-detail-list">
            <li>Responsive behaviour</li>
            <li>Accessibility</li>
            <li>Performance</li>
            <li>SEO fundamentals</li>
            <li>Secure data handling</li>
            <li>Maintainable code</li>
          </ul>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <p className="service-detail-label">LET’S TALK</p>
          <h2>Planning a website or web application?</h2>
          <p>Discuss your goals and requirements with the Corevexa team.</p>
          <Link to="/contact" className="btn btn-primary">
            Discuss Your Project
          </Link>
        </div>
      </section>
    </main>
  );
}

export default WebDevelopment;

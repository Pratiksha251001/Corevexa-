import { Link } from "react-router-dom";
import image from "../../assets/cyber.png";

function CybersecurityServices() {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-content">
          <div>
            <p className="service-detail-label">CYBERSECURITY SERVICES</p>
            <h1>Identify Weaknesses. Improve Security.</h1>
            <p className="service-detail-intro">
              Structured cybersecurity services to identify weaknesses, evaluate
              risks, and improve the security posture of authorized systems.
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
            alt="Cybersecurity illustration"
          />
        </div>
      </section>

      <section className="service-detail-offerings">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">SERVICE AREAS</p>
            <h2>Security Services for Authorized Systems</h2>
          </div>
          <div className="service-detail-card-grid">
            <article className="service-detail-card">
              <span>01</span>
              <h3>Security Assessment</h3>
            </article>
            <article className="service-detail-card">
              <span>02</span>
              <h3>Authorized Penetration Testing</h3>
            </article>
            <article className="service-detail-card">
              <span>03</span>
              <h3>Vulnerability Research</h3>
            </article>
            <article className="service-detail-card">
              <span>04</span>
              <h3>Application Security</h3>
            </article>
            <article className="service-detail-card">
              <span>05</span>
              <h3>Network Security</h3>
            </article>
            <article className="service-detail-card">
              <span>06</span>
              <h3>Security Configuration Review</h3>
            </article>
            <article className="service-detail-card">
              <span>07</span>
              <h3>Digital Forensics Support</h3>
            </article>
            <article className="service-detail-card">
              <span>08</span>
              <h3>Security Awareness and Consulting</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="service-detail-extra">
        <div className="container">
          <aside className="service-detail-notice">
            <h2>Responsible Engagement</h2>
            <p>
              All testing requires written authorization, a clearly defined
              scope, approved testing windows, and agreed rules of engagement.
            </p>
          </aside>
        </div>
      </section>

      <section className="service-detail-extra">
        <div className="container">
          <div className="service-detail-heading">
            <p className="service-detail-label">PROJECT DETAILS</p>
            <h2>Assessment Deliverables</h2>
            <p>Deliverables are agreed for each engagement and may include:</p>
          </div>
          <ul className="service-detail-list">
            <li>Executive summary</li>
            <li>Technical findings and evidence</li>
            <li>Severity ratings</li>
            <li>Remediation guidance</li>
            <li>Verification report</li>
          </ul>
        </div>
      </section>

      <section className="service-detail-cta">
        <div className="container">
          <p className="service-detail-label">LET’S TALK</p>
          <h2>Discuss a cybersecurity requirement</h2>
          <p>
            Request a consultation or discuss an authorized security assessment.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Request a Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}

export default CybersecurityServices;

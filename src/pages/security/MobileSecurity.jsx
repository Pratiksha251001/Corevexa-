import React from "react";
import { Link } from "react-router-dom";
import {
  Smartphone,
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  Database,
  Code,
  Globe,
  KeyRound,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  Search,
  Settings,
  SmartphoneNfc,
} from "lucide-react";

import mobileSecurityVisual from "../../assets/mobile-security-visual.svg";

const assessmentAreas = [
  {
    icon: Smartphone,
    title: "Android & iOS Security",
    description:
      "Review authorized Android and iOS applications for platform-specific security weaknesses and implementation concerns.",
  },
  {
    icon: LockKeyhole,
    title: "Authentication & Authorization",
    description:
      "Evaluate login mechanisms, session handling, account permissions, and access control implementation.",
  },
  {
    icon: Database,
    title: "Secure Data Storage",
    description:
      "Examine how sensitive information is stored, protected, and handled within the application and on the device.",
  },
  {
    icon: Globe,
    title: "API & Network Communication",
    description:
      "Review application communication with backend services, API access controls, and transport security configurations.",
  },
  {
    icon: KeyRound,
    title: "Cryptography & Key Management",
    description:
      "Assess relevant encryption practices, cryptographic implementation, and sensitive key-handling mechanisms.",
  },
  {
    icon: Settings,
    title: "Permissions & Configuration",
    description:
      "Review application permissions, platform settings, exported components, and security-related configuration.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Scope & Authorization",
    description:
      "Confirm application ownership, approved package versions, test accounts, devices, and assessment boundaries.",
  },
  {
    number: "02",
    title: "Application Review",
    description:
      "Review application architecture, platform implementation, permissions, and relevant security configurations.",
  },
  {
    number: "03",
    title: "Static Security Analysis",
    description:
      "Examine authorized application components and code or binary artifacts for potential security weaknesses.",
  },
  {
    number: "04",
    title: "Dynamic Security Testing",
    description:
      "Perform controlled runtime checks using approved test environments and accounts.",
  },
  {
    number: "05",
    title: "Risk Evaluation",
    description:
      "Analyze validated findings based on potential impact, exposure, and application security context.",
  },
  {
    number: "06",
    title: "Reporting & Guidance",
    description:
      "Provide documented findings, evidence, and recommendations for improving application security.",
  },
];

const deliverables = [
  "Mobile application security assessment report",
  "Android and/or iOS security observations",
  "Authentication and session management findings",
  "Data storage and communication observations",
  "API and application configuration findings",
  "Risk-based issue classification",
  "Supporting technical evidence",
  "Remediation recommendations",
  "Optional remediation validation",
];

function MobileSecurity() {
  return (
    <main className="mobile-security-page">
      <section className="ms-hero">
        <div className="ms-container ms-hero-grid">
          <div className="ms-hero-content">
            <span className="ms-label">
              CORE VEXA CORP / SECURITY ASSESSMENT
            </span>

            <h1>
              Mobile Application
              <span> Security Assessment</span>
            </h1>

            <p>
              Identify potential security weaknesses in mobile applications
              through structured reviews of application architecture,
              authentication, data protection, permissions, and API
              communication.
            </p>

            <div className="ms-hero-actions">
              <Link to="/contact" className="ms-btn ms-btn-primary">
                Request an Assessment <ArrowRight size={18} />
              </Link>

              <Link to="/security-assessment" className="ms-btn ms-btn-outline">
                Explore Security Services
              </Link>
            </div>

            <div className="ms-hero-note">
              <ShieldCheck size={18} />
              <span>
                Mobile testing is performed only on applications and
                environments explicitly authorized for assessment.
              </span>
            </div>
          </div>

          <div className="ms-hero-visual">
            <img
              src={mobileSecurityVisual}
              alt="Mobile application security assessment"
            />
          </div>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-container">
          <div className="ms-section-heading">
            <span className="ms-label">ASSESSMENT OVERVIEW</span>
            <h2>Build Confidence in Your Mobile Applications</h2>
            <p>
              Mobile applications handle user identities, personal information,
              business data, and communication with backend systems. A
              structured security assessment helps identify weaknesses that may
              affect application users and organizational data.
            </p>
          </div>

          <div className="ms-platform-strip">
            <div className="ms-platform-item">
              <Smartphone size={25} />
              <span>Android Applications</span>
            </div>

            <div className="ms-platform-item">
              <SmartphoneNfc size={25} />
              <span>iOS Applications</span>
            </div>

            <div className="ms-platform-item">
              <Code size={25} />
              <span>Mobile APIs & Integrations</span>
            </div>
          </div>

          <div className="ms-assessment-grid">
            {assessmentAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="ms-assessment-card" key={index}>
                  <div className="ms-card-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ms-scope-section">
        <div className="ms-container ms-scope-grid">
          <div>
            <span className="ms-label">ASSESSMENT SCOPE</span>
            <h2>What Do We Examine?</h2>

            <p>
              The assessment scope is defined according to the application,
              platform, architecture, and testing permissions agreed before the
              engagement.
            </p>

            <ul className="ms-check-list">
              <li>
                <CheckCircle2 size={19} />
                <span>Android and iOS application components</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>Authentication and session management</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>Local data storage and sensitive information</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>API endpoints and backend communication</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>Application permissions and platform settings</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>Encryption and cryptographic implementation</span>
              </li>

              <li>
                <CheckCircle2 size={19} />
                <span>Application code and security configurations</span>
              </li>
            </ul>
          </div>

          <div className="ms-scope-card">
            <div className="ms-scope-icon">
              <Fingerprint size={32} />
            </div>

            <h3>Application-Level Security Review</h3>

            <p>
              Review relevant mobile application controls to understand how the
              application protects identities, information, and interactions
              with connected services.
            </p>

            <div className="ms-scope-divider" />

            <div className="ms-scope-feature">
              <ShieldCheck size={19} />
              <span>Application security controls</span>
            </div>

            <div className="ms-scope-feature">
              <LockKeyhole size={19} />
              <span>Data and identity protection</span>
            </div>

            <div className="ms-scope-feature">
              <Globe size={19} />
              <span>Secure communication review</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-process-section">
        <div className="ms-container">
          <div className="ms-section-heading">
            <span className="ms-label">OUR METHODOLOGY</span>
            <h2>A Structured Mobile Security Testing Process</h2>
            <p>
              Each assessment follows a defined methodology to support
              controlled testing, reliable findings, and practical remediation
              guidance.
            </p>
          </div>

          <div className="ms-process-grid">
            {processSteps.map((step) => (
              <article className="ms-process-card" key={step.number}>
                <span className="ms-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ms-section">
        <div className="ms-container ms-deliverables-grid">
          <div className="ms-deliverables-content">
            <span className="ms-label">ASSESSMENT DELIVERABLES</span>
            <h2>Understand Findings. Improve Application Security.</h2>

            <p>
              The final report organizes identified issues and supporting
              evidence to help development and security teams prioritize
              appropriate improvements.
            </p>

            <ul className="ms-check-list">
              {deliverables.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ms-report-card">
            <div className="ms-report-icon">
              <FileCheck size={32} />
            </div>

            <span className="ms-report-label">ASSESSMENT OUTPUT</span>
            <h3>Mobile Security Report</h3>

            <div className="ms-report-line" />
            <div className="ms-report-line ms-short-line" />
            <div className="ms-report-line" />

            <div className="ms-report-feature">
              <Search size={19} />
              <span>Evidence-based observations</span>
            </div>

            <div className="ms-report-feature">
              <ShieldCheck size={19} />
              <span>Risk-focused findings</span>
            </div>

            <div className="ms-report-feature">
              <Code size={19} />
              <span>Developer remediation guidance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-authorization">
        <div className="ms-container ms-authorization-inner">
          <div className="ms-authorization-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h2>Authorization & Application Protection</h2>

            <p>
              Mobile application assessments require explicit authorization from
              the application owner or an authorized representative. Approved
              application versions, test accounts, devices, API environments,
              and testing boundaries must be agreed in advance. Third-party
              applications and services are excluded unless separately
              authorized.
            </p>
          </div>
        </div>
      </section>

      <section className="ms-cta">
        <div className="ms-container ms-cta-inner">
          <div>
            <span className="ms-label">SECURE YOUR MOBILE EXPERIENCE</span>

            <h2>Make Application Security a Priority.</h2>

            <p>
              Discuss your Android, iOS, or mobile application security
              assessment requirements with Corevexa Corp.
            </p>
          </div>

          <Link to="/contact" className="ms-btn ms-btn-primary">
            Discuss Your Requirements <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default MobileSecurity;

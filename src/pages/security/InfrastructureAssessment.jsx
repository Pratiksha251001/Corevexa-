import React from "react";
import { Link } from "react-router-dom";
import {
  Server,
  ShieldCheck,
  Monitor,
  LockKeyhole,
  Settings,
  Database,
  HardDrive,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Activity,
  FileCheck,
} from "lucide-react";

import "../../styles/InfrastructureAssessment.css";
import infrastructureSecurityVisual from "../../assets/infrastructure-security-visual.svg";

const assessmentAreas = [
  {
    icon: Server,
    title: "Server Security Assessment",
    description:
      "Review authorized server environments, operating system configurations, exposed services, and security controls.",
  },
  {
    icon: Monitor,
    title: "Endpoint Security",
    description:
      "Evaluate endpoint protection settings, device configurations, security policies, and potential exposure.",
  },
  {
    icon: LockKeyhole,
    title: "Identity & Access Management",
    description:
      "Review user permissions, privileged access, authentication controls, and account management practices.",
  },
  {
    icon: Settings,
    title: "System Configuration Review",
    description:
      "Identify insecure configurations, unnecessary services, outdated settings, and configuration weaknesses.",
  },
  {
    icon: Database,
    title: "Data & Storage Security",
    description:
      "Review storage access controls, data protection settings, and security considerations for infrastructure data.",
  },
  {
    icon: HardDrive,
    title: "Backup & Recovery Controls",
    description:
      "Examine backup configurations, access restrictions, recovery procedures, and resilience-related controls.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Scope Definition",
    description:
      "Identify infrastructure components, systems, locations, and assessment boundaries approved by the organization.",
  },
  {
    number: "02",
    title: "Asset & Environment Review",
    description:
      "Review the authorized infrastructure inventory, operating environments, and relevant system dependencies.",
  },
  {
    number: "03",
    title: "Configuration Analysis",
    description:
      "Examine system configurations, access policies, security settings, and infrastructure controls.",
  },
  {
    number: "04",
    title: "Security Validation",
    description:
      "Validate identified concerns through controlled checks within the agreed assessment scope.",
  },
  {
    number: "05",
    title: "Risk Evaluation",
    description:
      "Assess findings according to their potential impact, exposure, and relevance to business operations.",
  },
  {
    number: "06",
    title: "Reporting & Recommendations",
    description:
      "Document observations, supporting evidence, risk considerations, and practical remediation guidance.",
  },
];

const deliverables = [
  "Infrastructure security assessment report",
  "System configuration observations",
  "Server and endpoint security findings",
  "Identity and access control observations",
  "Risk-based issue classification",
  "Supporting technical evidence",
  "Remediation recommendations",
  "Optional remediation validation",
];

function InfrastructureAssessment() {
  return (
    <main className="infra-page">
      <section className="infra-hero">
        <div className="infra-container infra-hero-grid">
          <div className="infra-hero-content">
            <span className="infra-label">
              CORE VEXA CORP / SECURITY ASSESSMENT
            </span>

            <h1>
              IT Infrastructure
              <span> Security Assessment</span>
            </h1>

            <p>
              Evaluate the security posture of your IT infrastructure through
              structured reviews of servers, endpoints, system configurations,
              access controls, and supporting technology environments.
            </p>

            <div className="infra-hero-actions">
              <Link to="/contact" className="infra-btn infra-btn-primary">
                Request an Assessment <ArrowRight size={18} />
              </Link>

              <Link
                to="/security-assessment"
                className="infra-btn infra-btn-outline"
              >
                Explore Security Services
              </Link>
            </div>

            <div className="infra-hero-note">
              <ShieldCheck size={18} />
              <span>
                All assessment activities are limited to explicitly authorized
                systems and infrastructure.
              </span>
            </div>
          </div>

          <div className="infra-hero-visual">
            <img
              src={infrastructureSecurityVisual}
              alt="Infrastructure security assessment"
            />
          </div>
        </div>
      </section>

      <section className="infra-section">
        <div className="infra-container">
          <div className="infra-section-heading">
            <span className="infra-label">ASSESSMENT OVERVIEW</span>
            <h2>Strengthen the Foundation of Your IT Environment</h2>
            <p>
              IT infrastructure supports an organization's systems,
              applications, and daily operations. A structured assessment helps
              identify configuration gaps, access weaknesses, and security
              concerns across authorized infrastructure components.
            </p>
          </div>

          <div className="infra-assessment-grid">
            {assessmentAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="infra-assessment-card" key={index}>
                  <div className="infra-card-icon">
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

      <section className="infra-scope-section">
        <div className="infra-container infra-scope-grid">
          <div>
            <span className="infra-label">ASSESSMENT SCOPE</span>
            <h2>What Can Be Reviewed?</h2>
            <p>
              Assessment scope is agreed before work begins and depends on the
              organization's infrastructure, technology stack, and assessment
              objectives.
            </p>

            <ul className="infra-check-list">
              <li>
                <CheckCircle2 size={19} />
                <span>Physical and virtual server environments</span>
              </li>
              <li>
                <CheckCircle2 size={19} />
                <span>Workstations and authorized endpoint devices</span>
              </li>
              <li>
                <CheckCircle2 size={19} />
                <span>Operating systems and system configurations</span>
              </li>
              <li>
                <CheckCircle2 size={19} />
                <span>User accounts and privileged access controls</span>
              </li>
              <li>
                <CheckCircle2 size={19} />
                <span>Storage, backup, and recovery configurations</span>
              </li>
              <li>
                <CheckCircle2 size={19} />
                <span>Infrastructure security policies and procedures</span>
              </li>
            </ul>
          </div>

          <div className="infra-scope-card">
            <div className="infra-scope-card-icon">
              <ClipboardCheck size={32} />
            </div>

            <h3>Defined Assessment Boundaries</h3>
            <p>
              Every engagement begins with an agreed scope that identifies the
              systems, assets, permissions, and activities included in the
              assessment.
            </p>

            <div className="infra-scope-divider" />

            <div className="infra-scope-feature">
              <ShieldCheck size={19} />
              <span>Written authorization</span>
            </div>

            <div className="infra-scope-feature">
              <FileCheck size={19} />
              <span>Documented assessment scope</span>
            </div>

            <div className="infra-scope-feature">
              <Activity size={19} />
              <span>Controlled assessment activities</span>
            </div>
          </div>
        </div>
      </section>

      <section className="infra-process-section">
        <div className="infra-container">
          <div className="infra-section-heading">
            <span className="infra-label">OUR METHODOLOGY</span>
            <h2>A Structured Infrastructure Assessment</h2>
            <p>
              A consistent assessment methodology supports systematic review,
              evidence-based findings, and practical recommendations.
            </p>
          </div>

          <div className="infra-process-grid">
            {processSteps.map((step) => (
              <article className="infra-process-card" key={step.number}>
                <span className="infra-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="infra-section">
        <div className="infra-container infra-deliverables-grid">
          <div className="infra-deliverables-content">
            <span className="infra-label">ASSESSMENT DELIVERABLES</span>
            <h2>Actionable Infrastructure Security Insights</h2>
            <p>
              Findings are organized into a clear report to help technical teams
              understand identified concerns, evaluate their significance, and
              plan appropriate security improvements.
            </p>

            <ul className="infra-check-list">
              {deliverables.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="infra-report-card">
            <div className="infra-report-icon">
              <FileCheck size={32} />
            </div>

            <span className="infra-report-label">ASSESSMENT OUTPUT</span>
            <h3>Infrastructure Assessment Report</h3>

            <div className="infra-report-line" />
            <div className="infra-report-line infra-short-line" />
            <div className="infra-report-line" />

            <div className="infra-report-feature">
              <SearchIcon />
              <span>Documented observations</span>
            </div>

            <div className="infra-report-feature">
              <ShieldCheck size={19} />
              <span>Risk-focused findings</span>
            </div>

            <div className="infra-report-feature">
              <Settings size={19} />
              <span>Remediation guidance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="infra-authorization">
        <div className="infra-container infra-authorization-inner">
          <div className="infra-authorization-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h2>Authorization & Infrastructure Protection</h2>
            <p>
              Infrastructure assessments are performed only with explicit
              permission from the relevant system or asset owner. Assessment
              boundaries, approved activities, access permissions, and any
              operational restrictions must be agreed in advance. Activities
              outside the authorized scope are excluded.
            </p>
          </div>
        </div>
      </section>

      <section className="infra-cta">
        <div className="infra-container infra-cta-inner">
          <div>
            <span className="infra-label">SECURE YOUR IT FOUNDATION</span>
            <h2>Understand Your Infrastructure Security Risks.</h2>
            <p>
              Connect with Corevexa Corp to discuss your infrastructure
              assessment requirements.
            </p>
          </div>

          <Link to="/contact" className="infra-btn infra-btn-primary">
            Discuss Your Requirements <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function SearchIcon() {
  return <Activity size={19} />;
}

export default InfrastructureAssessment;

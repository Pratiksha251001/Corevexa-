import React from "react";
import { Link } from "react-router-dom";
import {
  Network,
  ShieldCheck,
  Server,
  Router,
  LockKeyhole,
  Search,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  Activity,
  Settings,
} from "lucide-react";

import networkSecurityVisual from "../../assets/network-security-visual.svg";

const assessmentAreas = [
  {
    icon: Network,
    title: "Network Architecture Review",
    description:
      "Review network design, segmentation, connectivity, and security boundaries to identify potential weaknesses.",
  },
  {
    icon: Router,
    title: "Network Device Security",
    description:
      "Assess the security configuration of routers, switches, firewalls, and other authorized network devices.",
  },
  {
    icon: ShieldCheck,
    title: "Firewall & Access Controls",
    description:
      "Review firewall policies, filtering rules, access restrictions, and network-level security controls.",
  },
  {
    icon: Server,
    title: "Internal Network Assessment",
    description:
      "Evaluate authorized internal network environments for exposure, configuration gaps, and security weaknesses.",
  },
  {
    icon: LockKeyhole,
    title: "Network Segmentation",
    description:
      "Examine separation between network zones, sensitive systems, and critical infrastructure.",
  },
  {
    icon: Activity,
    title: "Network Exposure Analysis",
    description:
      "Identify unnecessary exposure, accessible services, and potential weaknesses within the approved assessment scope.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Scope & Authorization",
    description:
      "Define network boundaries, approved IP ranges, testing permissions, and assessment objectives.",
  },
  {
    number: "02",
    title: "Network Discovery",
    description:
      "Review the authorized network environment and identify relevant devices, services, and network segments.",
  },
  {
    number: "03",
    title: "Configuration Review",
    description:
      "Examine network device configurations, firewall policies, access controls, and security settings.",
  },
  {
    number: "04",
    title: "Security Validation",
    description:
      "Perform controlled security checks within the approved scope to validate identified weaknesses.",
  },
  {
    number: "05",
    title: "Risk Analysis",
    description:
      "Evaluate findings based on potential impact, exposure, and the security relevance of each issue.",
  },
  {
    number: "06",
    title: "Reporting & Guidance",
    description:
      "Provide documented findings, supporting evidence, and practical remediation recommendations.",
  },
];

const deliverables = [
  "Network security assessment report",
  "Identified configuration weaknesses",
  "Network exposure observations",
  "Risk-based finding classification",
  "Supporting technical evidence",
  "Remediation recommendations",
  "Optional remediation validation",
];

function NetworkSecurity() {
  return (
    <main className="network-security-page">
      <section className="ns-hero">
        <div className="ns-container ns-hero-grid">
          <div className="ns-hero-content">
            <span className="ns-label">
              CORE VEXA CORP / SECURITY ASSESSMENT
            </span>

            <h1>
              Network Security
              <span> Assessment</span>
            </h1>

            <p>
              Evaluate network infrastructure, identify security weaknesses, and
              understand potential exposure through structured and authorized
              network security assessments.
            </p>

            <div className="ns-hero-actions">
              <Link to="/contact" className="ns-btn ns-btn-primary">
                Request an Assessment <ArrowRight size={18} />
              </Link>

              <Link to="/security-assessment" className="ns-btn ns-btn-outline">
                Explore Security Services
              </Link>
            </div>

            <div className="ns-hero-note">
              <ShieldCheck size={18} />
              <span>
                Assessment activities are conducted only within explicitly
                authorized environments.
              </span>
            </div>
          </div>

          <div className="ns-hero-visual">
            <img
              src={networkSecurityVisual}
              alt="Network security assessment"
            />
          </div>
        </div>
      </section>

      <section className="ns-section">
        <div className="ns-container">
          <div className="ns-section-heading">
            <span className="ns-label">ASSESSMENT OVERVIEW</span>
            <h2>Understand Your Network Security Posture</h2>
            <p>
              Network security assessments examine how systems, devices, and
              network controls are configured and connected. The objective is to
              identify weaknesses that could affect the confidentiality,
              integrity, and availability of network resources.
            </p>
          </div>

          <div className="ns-assessment-grid">
            {assessmentAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="ns-assessment-card" key={index}>
                  <div className="ns-card-icon">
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

      <section className="ns-process-section">
        <div className="ns-container">
          <div className="ns-section-heading">
            <span className="ns-label">OUR METHODOLOGY</span>
            <h2>A Structured Assessment Process</h2>
            <p>
              Each engagement follows a defined process to ensure controlled
              testing, clear documentation, and actionable security
              recommendations.
            </p>
          </div>

          <div className="ns-process-grid">
            {processSteps.map((step) => (
              <article className="ns-process-card" key={step.number}>
                <span className="ns-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ns-section">
        <div className="ns-container ns-info-grid">
          <div className="ns-info-content">
            <span className="ns-label">ASSESSMENT DELIVERABLES</span>
            <h2>Clear Findings. Practical Recommendations.</h2>

            <p>
              The assessment concludes with structured documentation that helps
              organizations understand identified weaknesses and prioritize
              appropriate security improvements.
            </p>

            <ul className="ns-deliverable-list">
              {deliverables.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ns-report-card">
            <div className="ns-report-icon">
              <FileCheck size={32} />
            </div>

            <span className="ns-report-label">ASSESSMENT OUTPUT</span>
            <h3>Network Security Report</h3>

            <div className="ns-report-line" />
            <div className="ns-report-line short" />
            <div className="ns-report-line" />

            <div className="ns-report-feature">
              <Search size={19} />
              <span>Evidence-based observations</span>
            </div>

            <div className="ns-report-feature">
              <Settings size={19} />
              <span>Remediation guidance</span>
            </div>

            <div className="ns-report-feature">
              <ShieldCheck size={19} />
              <span>Risk-focused recommendations</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ns-authorization">
        <div className="ns-container ns-authorization-inner">
          <div className="ns-authorization-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <h2>Authorization & Assessment Boundaries</h2>
            <p>
              Network assessment activities require explicit written
              authorization from the system or network owner. Testing is
              restricted to approved IP ranges, devices, environments, and
              agreed assessment boundaries. No unauthorized network access or
              testing is performed.
            </p>
          </div>
        </div>
      </section>

      <section className="ns-cta">
        <div className="ns-container ns-cta-inner">
          <div>
            <span className="ns-label">STRENGTHEN YOUR NETWORK</span>
            <h2>Build a More Secure Network Environment.</h2>
            <p>
              Discuss your network security requirements and assessment
              objectives with Corevexa Corp.
            </p>
          </div>

          <Link to="/contact" className="ns-btn ns-btn-primary">
            Discuss Your Requirements <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NetworkSecurity;

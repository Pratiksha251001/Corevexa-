import React from "react";
import { Link } from "react-router-dom";
import {
  Cloud,
  ShieldCheck,
  LockKeyhole,
  Database,
  Network,
  Activity,
  Server,
  KeyRound,
  FileSearch,
  ClipboardCheck,
  Search,
  Eye,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers3,
  Settings,
} from "lucide-react";

import cloudSecurityVisual from "../../assets/cloud-security-visual.svg";

const assessmentAreas = [
  {
    icon: Cloud,
    title: "Cloud Configuration Review",
    description:
      "Review cloud resource configurations, security settings, and exposure risks against agreed security requirements.",
  },
  {
    icon: KeyRound,
    title: "Identity & Access Management",
    description:
      "Assess user roles, permissions, privileged access, service identities, and access control practices.",
  },
  {
    icon: Database,
    title: "Data & Storage Protection",
    description:
      "Review storage permissions, data exposure risks, encryption settings, and data protection controls.",
  },
  {
    icon: Network,
    title: "Cloud Network Security",
    description:
      "Examine network architecture, security groups, firewall rules, segmentation, and permitted network exposure.",
  },
  {
    icon: Activity,
    title: "Logging & Monitoring",
    description:
      "Evaluate audit logging, security event visibility, monitoring coverage, and alerting configurations.",
  },
  {
    icon: RefreshCw,
    title: "Backup & Recovery Controls",
    description:
      "Review backup policies, recovery arrangements, retention settings, and resilience controls.",
  },
];

const assessmentProcess = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Scope & Authorization",
    description:
      "Confirm cloud accounts, subscriptions, environments, assessment boundaries, and written permissions.",
  },
  {
    number: "02",
    icon: Search,
    title: "Cloud Asset Review",
    description:
      "Identify in-scope cloud services, resources, architecture components, and relevant configurations.",
  },
  {
    number: "03",
    icon: Settings,
    title: "Configuration Analysis",
    description:
      "Review identity, storage, network, encryption, and platform security configurations.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Security Validation",
    description:
      "Validate agreed security controls using controlled, non-disruptive assessment methods.",
  },
  {
    number: "05",
    icon: AlertTriangle,
    title: "Risk Evaluation",
    description:
      "Analyze identified weaknesses based on their potential impact, exposure, and business context.",
  },
  {
    number: "06",
    icon: FileSearch,
    title: "Reporting & Guidance",
    description:
      "Deliver documented findings, supporting evidence, and practical remediation recommendations.",
  },
];

const scopeItems = [
  "Cloud accounts, subscriptions, and projects included in the agreed scope",
  "Virtual machines, compute services, and hosted workloads",
  "Identity roles, access policies, and privileged permissions",
  "Cloud storage, databases, and data protection settings",
  "Virtual networks, security groups, and firewall configurations",
  "Logging, monitoring, backup, and recovery controls",
  "Cloud architecture and security governance documentation",
];

const deliverables = [
  "Cloud security assessment report",
  "Documented findings with supporting evidence",
  "Risk-based prioritization of identified issues",
  "Cloud configuration and access-control observations",
  "Practical remediation recommendations",
  "Optional follow-up validation, where agreed",
];

function CloudSecurity() {
  return (
    <main className="cloud-security-page">
      <section className="cs-hero">
        <div className="cs-container cs-hero-grid">
          <div className="cs-hero-content">
            <span className="cs-label">
              <Cloud size={16} />
              SECURITY ASSESSMENT
            </span>

            <h1>
              Cloud Security
              <span> Assessment</span>
            </h1>

            <p>
              Evaluate cloud environments, identify configuration weaknesses,
              and strengthen the security of your cloud infrastructure through
              structured, evidence-led assessment.
            </p>

            <div className="cs-hero-actions">
              <Link to="/contact" className="cs-btn cs-btn-primary">
                Discuss an Assessment <ArrowRight size={17} />
              </Link>

              <a href="#cs-areas" className="cs-btn cs-btn-outline">
                Explore Assessment Areas
              </a>
            </div>

            <div className="cs-hero-note">
              <ShieldCheck size={17} />
              <span>
                Authorized assessments with clearly defined scope and
                permissions.
              </span>
            </div>
          </div>

          <div className="cs-hero-visual">
            <img
              src={cloudSecurityVisual}
              alt="Cloud security assessment framework"
            />
          </div>
        </div>
      </section>

      <section className="cs-intro cs-section">
        <div className="cs-container cs-intro-grid">
          <div>
            <span className="cs-section-label">CLOUD SECURITY REVIEW</span>
            <h2>
              Understand Your Cloud Security
              <span> Posture</span>
            </h2>
          </div>

          <div className="cs-intro-copy">
            <p>
              Cloud environments rely on interconnected services,
              configurations, identities, and data controls. A weakness in any
              of these areas may create unnecessary exposure or increase
              operational risk.
            </p>
            <p>
              Our assessment approach reviews agreed cloud resources and
              security controls to help organizations understand potential
              weaknesses and identify practical improvements.
            </p>
          </div>
        </div>
      </section>

      <section className="cs-section cs-areas-section" id="cs-areas">
        <div className="cs-container">
          <div className="cs-section-heading">
            <span className="cs-section-label">WHAT WE ASSESS</span>
            <h2>
              Cloud Security Assessment
              <span> Areas</span>
            </h2>
            <p>
              A structured review of key cloud security components within the
              agreed assessment scope.
            </p>
          </div>

          <div className="cs-area-grid">
            {assessmentAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="cs-area-card" key={item.title}>
                  <div className="cs-area-top">
                    <div className="cs-icon-box">
                      <Icon size={23} />
                    </div>
                    <span className="cs-area-number">0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="cs-card-line"></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cs-platform-section cs-section">
        <div className="cs-container cs-platform-grid">
          <div className="cs-platform-content">
            <span className="cs-section-label">CLOUD ENVIRONMENTS</span>
            <h2>
              Assessment Across
              <span> Cloud Platforms</span>
            </h2>
            <p>
              The assessment can be scoped around the cloud platform and
              services used by your organization. The exact coverage depends on
              the environment, available access, and written authorization.
            </p>

            <ul className="cs-check-list">
              <li>
                <CheckCircle2 size={18} />
                Cloud infrastructure and hosted workloads
              </li>
              <li>
                <CheckCircle2 size={18} />
                Identity, access, and permission configurations
              </li>
              <li>
                <CheckCircle2 size={18} />
                Storage, databases, and network services
              </li>
              <li>
                <CheckCircle2 size={18} />
                Security monitoring and governance controls
              </li>
            </ul>
          </div>

          <div className="cs-platform-visual">
            <div className="cs-platform-heading">
              <Layers3 size={20} />
              <span>Cloud Service Environment</span>
            </div>

            <div className="cs-platform-stack">
              <div className="cs-platform-layer">
                <Server size={20} />
                <div>
                  <strong>Infrastructure Layer</strong>
                  <small>Compute · Network · Storage</small>
                </div>
              </div>

              <div className="cs-platform-connector">
                <span></span>
              </div>

              <div className="cs-platform-layer">
                <LockKeyhole size={20} />
                <div>
                  <strong>Security Control Layer</strong>
                  <small>Identity · Encryption · Policies</small>
                </div>
              </div>

              <div className="cs-platform-connector">
                <span></span>
              </div>

              <div className="cs-platform-layer">
                <Eye size={20} />
                <div>
                  <strong>Visibility Layer</strong>
                  <small>Logging · Monitoring · Recovery</small>
                </div>
              </div>
            </div>

            <p className="cs-platform-caption">
              Illustrative cloud security assessment model
            </p>
          </div>
        </div>
      </section>

      <section className="cs-section cs-scope-section">
        <div className="cs-container cs-scope-grid">
          <div className="cs-scope-heading">
            <span className="cs-section-label">ASSESSMENT SCOPE</span>
            <h2>
              Define What
              <span> Gets Reviewed</span>
            </h2>
            <p>
              Every engagement begins with an agreed scope. Only the explicitly
              authorized accounts, services, resources, and environments are
              included.
            </p>

            <div className="cs-scope-note">
              <ShieldCheck size={21} />
              <div>
                <strong>Scope-led assessment</strong>
                <span>
                  Access and testing boundaries are confirmed before assessment
                  activities begin.
                </span>
              </div>
            </div>
          </div>

          <div className="cs-scope-list">
            {scopeItems.map((item, index) => (
              <div className="cs-scope-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
                <CheckCircle2 size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-process-section">
        <div className="cs-container">
          <div className="cs-section-heading">
            <span className="cs-section-label">OUR METHODOLOGY</span>
            <h2>
              A Structured Assessment
              <span> Process</span>
            </h2>
            <p>
              A clear workflow designed to support controlled assessment,
              meaningful findings, and actionable security improvements.
            </p>
          </div>

          <div className="cs-process-grid">
            {assessmentProcess.map((step) => {
              const Icon = step.icon;

              return (
                <article className="cs-process-card" key={step.number}>
                  <div className="cs-process-number">{step.number}</div>
                  <div className="cs-process-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cs-section cs-deliverables-section">
        <div className="cs-container cs-deliverables-grid">
          <div className="cs-deliverables-content">
            <span className="cs-section-label">ASSESSMENT OUTPUTS</span>
            <h2>
              Clear Findings.
              <span> Practical Guidance.</span>
            </h2>
            <p>
              Receive structured documentation that helps your team understand
              identified risks, evaluate their significance, and plan
              appropriate remediation.
            </p>

            <Link to="/contact" className="cs-text-link">
              Discuss Deliverables <ArrowRight size={17} />
            </Link>
          </div>

          <div className="cs-deliverables-list">
            {deliverables.map((item, index) => (
              <div className="cs-deliverable-item" key={item}>
                <span className="cs-deliverable-check">
                  <CheckCircle2 size={18} />
                </span>
                <p>{item}</p>
                <span className="cs-deliverable-index">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-authorization-section">
        <div className="cs-container">
          <div className="cs-authorization-box">
            <div className="cs-authorization-icon">
              <ShieldCheck size={30} />
            </div>

            <div className="cs-authorization-content">
              <span className="cs-section-label">
                AUTHORIZATION & RESPONSIBLE TESTING
              </span>
              <h2>Security Assessment Within Approved Boundaries</h2>
              <p>
                Cloud security assessments are performed only with appropriate
                written authorization and clearly documented scope. Activities
                involving third-party services, shared infrastructure, or
                provider-managed systems require applicable permissions and must
                follow relevant provider policies.
              </p>
              <p>
                No access to cloud accounts, data, or infrastructure is assumed
                without explicit approval from the authorized organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-cta-section">
        <div className="cs-container cs-cta-content">
          <div>
            <span className="cs-section-label">
              STRENGTHEN YOUR CLOUD SECURITY
            </span>
            <h2>
              Build Greater Confidence
              <span> in Your Cloud Environment.</span>
            </h2>
            <p>
              Discuss your cloud environment, assessment objectives, and
              authorization requirements with Corevexa Corp.
            </p>
          </div>

          <Link to="/contact" className="cs-btn cs-btn-primary">
            Contact Our Team <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default CloudSecurity;

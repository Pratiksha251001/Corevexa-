import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Search,
  Target,
  Bug,
  LockKeyhole,
  ClipboardCheck,
  FileSearch,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Activity,
  Layers3,
  Crosshair,
  RefreshCw,
  FileText,
  ShieldAlert,
  Fingerprint,
  Network,
} from "lucide-react";

import "../../styles/VAPT.css";
import vaptVisual from "../../assets/vapt-visual.svg";

const assessmentTypes = [
  {
    icon: Search,
    title: "Vulnerability Assessment",
    description:
      "Identify, analyze, and prioritize potential security weaknesses across authorized systems and applications.",
    points: [
      "Vulnerability identification",
      "Configuration weakness review",
      "Risk classification",
      "Remediation recommendations",
    ],
  },
  {
    icon: Target,
    title: "Penetration Testing",
    description:
      "Conduct controlled security testing to validate selected vulnerabilities and understand their potential impact.",
    points: [
      "Controlled security validation",
      "Defined testing scenarios",
      "Evidence collection",
      "Impact assessment",
    ],
  },
];

const assessmentAreas = [
  {
    icon: Activity,
    title: "Web Application Testing",
    description:
      "Review authorized web applications for common security weaknesses, access-control issues, and application-layer risks.",
  },
  {
    icon: Network,
    title: "Network Security Testing",
    description:
      "Evaluate approved network ranges, exposed services, and network security configurations.",
  },
  {
    icon: Layers3,
    title: "Infrastructure Assessment",
    description:
      "Review in-scope servers, endpoints, operating systems, and infrastructure security controls.",
  },
  {
    icon: LockKeyhole,
    title: "Access Control Testing",
    description:
      "Assess authentication, authorization, session handling, and privilege-management controls.",
  },
  {
    icon: Bug,
    title: "Vulnerability Analysis",
    description:
      "Analyze identified weaknesses, validate relevant findings, and evaluate their security significance.",
  },
  {
    icon: Fingerprint,
    title: "Security Configuration Review",
    description:
      "Examine relevant configurations, security settings, and control implementation within the approved scope.",
  },
];

const processSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Scope & Authorization",
    description:
      "Define authorized assets, testing boundaries, exclusions, objectives, and written permissions.",
  },
  {
    number: "02",
    icon: Search,
    title: "Information Gathering",
    description:
      "Review in-scope assets and collect relevant information using approved assessment methods.",
  },
  {
    number: "03",
    icon: Bug,
    title: "Vulnerability Identification",
    description:
      "Identify potential weaknesses through structured analysis and appropriate testing techniques.",
  },
  {
    number: "04",
    icon: Crosshair,
    title: "Controlled Validation",
    description:
      "Validate selected findings through controlled, non-destructive testing within agreed boundaries.",
  },
  {
    number: "05",
    icon: AlertTriangle,
    title: "Risk Analysis",
    description:
      "Evaluate findings based on severity, potential impact, exploitability, and business context.",
  },
  {
    number: "06",
    icon: FileText,
    title: "Reporting & Retesting",
    description:
      "Document findings, provide remediation guidance, and perform agreed follow-up validation.",
  },
];

const deliverables = [
  "Executive summary of assessment observations",
  "Technical findings with supporting evidence",
  "Risk ratings and vulnerability prioritization",
  "Description of potential security impact",
  "Practical remediation recommendations",
  "Optional remediation validation and retesting report",
];

const riskLevels = [
  {
    level: "Critical",
    description:
      "Issues that may represent an immediate and significant security risk.",
    className: "vapt-critical",
  },
  {
    level: "High",
    description:
      "Issues with substantial potential impact that require prompt attention.",
    className: "vapt-high",
  },
  {
    level: "Medium",
    description:
      "Issues that may create meaningful risk under specific conditions.",
    className: "vapt-medium",
  },
  {
    level: "Low",
    description:
      "Lower-impact weaknesses or security improvements that should be considered.",
    className: "vapt-low",
  },
  {
    level: "Informational",
    description:
      "Observations that provide useful security context or improvement guidance.",
    className: "vapt-info",
  },
];

function VAPT() {
  return (
    <main className="vapt-page">
      <section className="vapt-hero">
        <div className="vapt-container vapt-hero-grid">
          <div className="vapt-hero-content">
            <span className="vapt-label">
              <ShieldCheck size={16} />
              SECURITY ASSESSMENT
            </span>

            <h1>
              Vulnerability Assessment
              <span> & Penetration Testing</span>
            </h1>

            <p>
              Identify security weaknesses, validate potential risks through
              controlled testing, and gain actionable insights to improve your
              organization's security posture.
            </p>

            <div className="vapt-hero-actions">
              <Link to="/contact" className="vapt-btn vapt-btn-primary">
                Discuss VAPT <ArrowRight size={17} />
              </Link>

              <a href="#vapt-methodology" className="vapt-btn vapt-btn-outline">
                Explore Our Methodology
              </a>
            </div>

            <div className="vapt-hero-note">
              <LockKeyhole size={17} />
              <span>
                Authorized testing with defined scope and controlled validation.
              </span>
            </div>
          </div>

          <div className="vapt-hero-visual">
            <img src={vaptVisual} alt="VAPT security validation" />
          </div>
        </div>
      </section>

      <section className="vapt-section vapt-intro">
        <div className="vapt-container vapt-intro-grid">
          <div>
            <span className="vapt-section-label">UNDERSTANDING VAPT</span>
            <h2>
              Find Weaknesses.
              <span> Validate Risks.</span>
            </h2>
          </div>

          <div className="vapt-intro-copy">
            <p>
              Vulnerability Assessment and Penetration Testing help
              organizations understand weaknesses in their digital environments
              and evaluate the potential security impact.
            </p>
            <p>
              A structured VAPT engagement combines vulnerability identification
              with controlled validation, helping teams prioritize remediation
              based on documented findings and business context.
            </p>
          </div>
        </div>
      </section>

      <section className="vapt-section vapt-types-section">
        <div className="vapt-container">
          <div className="vapt-section-heading">
            <span className="vapt-section-label">
              TWO COMPLEMENTARY ACTIVITIES
            </span>
            <h2>
              Vulnerability Assessment
              <span> vs Penetration Testing</span>
            </h2>
            <p>
              Both activities support security improvement, but they serve
              different purposes within an assessment engagement.
            </p>
          </div>

          <div className="vapt-type-grid">
            {assessmentTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="vapt-type-card" key={item.title}>
                  <div className="vapt-type-top">
                    <div className="vapt-icon-box">
                      <Icon size={27} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={16} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="vapt-difference-note">
            <ShieldCheck size={22} />
            <p>
              <strong>Key distinction:</strong> Vulnerability assessment focuses
              on identifying and prioritizing weaknesses, while penetration
              testing uses controlled validation to understand whether selected
              weaknesses can create practical security impact.
            </p>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="vapt-section vapt-areas-section">
        <div className="vapt-container">
          <div className="vapt-section-heading">
            <span className="vapt-section-label">ASSESSMENT COVERAGE</span>
            <h2>
              Areas Covered Under
              <span> VAPT</span>
            </h2>
            <p>
              Assessment coverage is selected according to the organization's
              environment, objectives, and approved scope.
            </p>
          </div>

          <div className="vapt-area-grid">
            {assessmentAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="vapt-area-card" key={item.title}>
                  <div className="vapt-area-top">
                    <div className="vapt-icon-box">
                      <Icon size={23} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section
        className="vapt-section vapt-methodology-section"
        id="vapt-methodology"
      >
        <div className="vapt-container">
          <div className="vapt-section-heading">
            <span className="vapt-section-label">OUR APPROACH</span>
            <h2>
              Structured VAPT
              <span> Methodology</span>
            </h2>
            <p>
              A defined assessment lifecycle that emphasizes authorization,
              controlled validation, evidence, and practical outcomes.
            </p>
          </div>

          <div className="vapt-process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="vapt-process-card" key={step.number}>
                  <span className="vapt-process-number">{step.number}</span>

                  <div className="vapt-process-icon">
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

      <section className="vapt-section vapt-risk-section">
        <div className="vapt-container vapt-risk-grid">
          <div className="vapt-risk-content">
            <span className="vapt-section-label">RISK CLASSIFICATION</span>
            <h2>
              Understand Finding
              <span> Severity</span>
            </h2>
            <p>
              Findings can be categorized to help teams understand relative risk
              and plan remediation. Final severity depends on the assessment
              context, impact, exposure, and applicable scoring methodology.
            </p>

            <div className="vapt-risk-note">
              <AlertTriangle size={21} />
              <span>
                Risk ratings are assessment outputs, not a guarantee of
                exploitability or business impact.
              </span>
            </div>
          </div>

          <div className="vapt-risk-list">
            {riskLevels.map((risk) => (
              <div
                className={`vapt-risk-item ${risk.className}`}
                key={risk.level}
              >
                <span className="vapt-risk-indicator"></span>
                <div>
                  <strong>{risk.level}</strong>
                  <p>{risk.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="vapt-section vapt-deliverables-section">
        <div className="vapt-container vapt-deliverables-grid">
          <div className="vapt-deliverables-content">
            <span className="vapt-section-label">ASSESSMENT OUTPUTS</span>
            <h2>
              Evidence-Led Findings.
              <span> Actionable Reports.</span>
            </h2>
            <p>
              Receive structured documentation that helps technical teams
              understand findings, prioritize security improvements, and plan
              remediation.
            </p>

            <Link to="/contact" className="vapt-text-link">
              Discuss Assessment Outputs <ArrowRight size={17} />
            </Link>
          </div>

          <div className="vapt-deliverables-list">
            {deliverables.map((item, index) => (
              <div className="vapt-deliverable-item" key={item}>
                <CheckCircle2 size={19} />
                <p>{item}</p>
                <span>0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="vapt-section vapt-remediation-section">
        <div className="vapt-container">
          <div className="vapt-section-heading">
            <span className="vapt-section-label">BEYOND IDENTIFICATION</span>
            <h2>
              Remediation & Follow-Up
              <span> Validation</span>
            </h2>
            <p>
              Findings become more useful when they lead to clear corrective
              actions and appropriate follow-up.
            </p>
          </div>

          <div className="vapt-remediation-grid">
            <div className="vapt-remediation-card">
              <div className="vapt-remediation-icon">
                <FileSearch size={25} />
              </div>
              <h3>Remediation Guidance</h3>
              <p>
                Provide practical recommendations to help address identified
                weaknesses and improve relevant security controls.
              </p>
            </div>

            <div className="vapt-remediation-card">
              <div className="vapt-remediation-icon">
                <RefreshCw size={25} />
              </div>
              <h3>Retesting</h3>
              <p>
                Where agreed, perform follow-up validation to review whether
                reported issues have been appropriately addressed.
              </p>
            </div>

            <div className="vapt-remediation-card">
              <div className="vapt-remediation-icon">
                <ClipboardCheck size={25} />
              </div>
              <h3>Closure Reporting</h3>
              <p>
                Document retest observations and communicate the status of
                previously reported findings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="vapt-authorization-section">
        <div className="vapt-container">
          <div className="vapt-authorization-box">
            <div className="vapt-authorization-icon">
              <ShieldAlert size={30} />
            </div>

            <div>
              <span className="vapt-section-label">
                AUTHORIZATION & TESTING BOUNDARIES
              </span>
              <h2>Responsible Security Testing Comes First</h2>
              <p>
                VAPT activities are performed only against explicitly authorized
                assets and within documented engagement boundaries. Written
                permission, agreed testing windows, permitted techniques,
                exclusions, and escalation contacts should be established before
                testing begins.
              </p>
              <p>
                Third-party systems, shared infrastructure, production
                environments, and external services are not included unless the
                appropriate permissions and approvals are obtained. Testing is
                planned to avoid unnecessary disruption or unauthorized access.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="vapt-cta-section">
        <div className="vapt-container vapt-cta-content">
          <div>
            <span className="vapt-section-label">
              IMPROVE YOUR SECURITY POSTURE
            </span>
            <h2>
              Make Security Weaknesses
              <span> Visible and Actionable.</span>
            </h2>
            <p>
              Discuss your VAPT objectives, authorized scope, and assessment
              requirements with Corevexa Corp.
            </p>
          </div>

          <Link to="/contact" className="vapt-btn vapt-btn-primary">
            Contact Our Team <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default VAPT;

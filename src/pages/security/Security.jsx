import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Globe,
  Network,
  Server,
  Smartphone,
  Cloud,
  Search,
  Target,
  ClipboardCheck,
  FileText,
  Lock,
  ArrowRight,
  CheckCircle,
  RefreshCw,
  Eye,
} from "lucide-react";

const assessments = [
  {
    title: "Web Application Security Assessment",
    description:
      "Evaluate web applications for authentication, access control, session management and application security weaknesses.",
    icon: Globe,
    link: "/security-assessment/web-security",
  },
  {
    title: "Network Security Assessment",
    description:
      "Review network configurations, exposed services, segmentation and access controls.",
    icon: Network,
    link: "/security-assessment/network-security",
  },
  {
    title: "IT Infrastructure Assessment",
    description:
      "Review server configurations, operating system security and infrastructure controls.",
    icon: Server,
    link: "/security-assessment/infrastructure",
  },
  {
    title: "Mobile Application Security Assessment",
    description:
      "Evaluate Android and iOS applications, data handling, permissions and API communication.",
    icon: Smartphone,
    link: "/security-assessment/mobile-security",
  },
  {
    title: "Cloud Security Assessment",
    description:
      "Review cloud permissions, storage exposure, workload configurations and security controls.",
    icon: Cloud,
    link: "/security-assessment/cloud-security",
  },
  {
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "Identify vulnerabilities and validate selected findings through controlled, authorized testing.",
    icon: Search,
    link: "/security-assessment/vapt",
  },
];

const process = [
  {
    title: "Scope Definition",
    description:
      "Define systems, objectives, permissions and testing boundaries.",
    icon: Target,
  },
  {
    title: "Information Gathering",
    description:
      "Collect relevant technical information from authorized sources.",
    icon: Search,
  },
  {
    title: "Security Analysis",
    description:
      "Evaluate weaknesses, vulnerabilities and security misconfigurations.",
    icon: Eye,
  },
  {
    title: "Controlled Testing",
    description:
      "Validate findings within the approved scope and agreed safety limits.",
    icon: ShieldCheck,
  },
  {
    title: "Reporting",
    description:
      "Document evidence, severity classifications and technical findings.",
    icon: FileText,
  },
  {
    title: "Remediation Support",
    description:
      "Provide improvement recommendations and authorized verification.",
    icon: RefreshCw,
  },
];

const deliverables = [
  "Executive summary",
  "Technical assessment report",
  "Documented security findings",
  "Severity classification",
  "Supporting evidence",
  "Remediation recommendations",
  "Retest and verification results, where agreed",
];

const faqs = [
  {
    question: "What is required before an assessment begins?",
    answer:
      "Written authorization, asset details, assessment objectives and agreed testing boundaries are required before work begins.",
  },
  {
    question: "Can third-party systems be assessed?",
    answer:
      "Third-party systems can only be included when the client has the necessary authority and explicit permission.",
  },
  {
    question: "What will the assessment report include?",
    answer:
      "Depending on the engagement, reports may include an executive summary, technical findings, severity ratings, evidence and remediation recommendations.",
  },
  {
    question: "Is retesting available?",
    answer:
      "Retesting can be arranged as part of an engagement to verify whether identified issues have been addressed.",
  },
];

function Security() {
  return (
    <main className="security-page">
      {/* HERO */}
      <section className="security-hero">
        <div className="security-container">
          <span className="security-label">
            COREVEXA CORP / SECURITY ASSESSMENT
          </span>

          <div className="security-hero-icon">
            <ShieldCheck size={36} />
          </div>

          <h1>
            Identify Vulnerabilities.
            <br />
            Understand Risks.
            <br />
            Strengthen Security.
          </h1>

          <p>
            Our security assessments identify weaknesses, evaluate digital risks
            and help improve the security posture of applications, networks and
            IT infrastructure.
          </p>

          <Link to="/contact" className="security-btn">
            Request Security Assessment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ASSESSMENT CATEGORIES */}
      <section className="security-section">
        <div className="security-container">
          <div className="security-heading">
            <span className="security-label">OUR SERVICES</span>
            <h2>Security Assessment Categories</h2>
            <p>
              Select an assessment based on your technology environment and
              security requirements.
            </p>
          </div>

          <div className="security-grid">
            {assessments.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link to={item.link} className="security-card" key={index}>
                  <div className="security-card-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <span className="security-card-link">
                    Explore Assessment
                    <ArrowRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="security-section security-light">
        <div className="security-container">
          <div className="security-heading">
            <span className="security-label">OUR METHODOLOGY</span>
            <h2>Our Assessment Process</h2>
            <p>
              A structured, evidence-led approach focused on authorization,
              clear scope and controlled validation.
            </p>
          </div>

          <div className="security-process-grid">
            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="security-process-card" key={index}>
                  <span className="security-number">0{index + 1}</span>

                  <Icon className="security-process-icon" size={29} />

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="security-section">
        <div className="security-container security-deliverables">
          <div>
            <span className="security-label">ASSESSMENT OUTPUTS</span>
            <h2>Clear Findings. Practical Recommendations.</h2>
            <p>
              Deliverables are agreed for each engagement and may include
              technical documentation, evidence and actionable recommendations.
            </p>
          </div>

          <div className="security-deliverables-list">
            {deliverables.map((item, index) => (
              <div className="security-check" key={index}>
                <CheckCircle size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="security-authorization">
        <div className="security-container security-auth-inner">
          <div className="security-auth-icon">
            <Lock size={35} />
          </div>

          <div>
            <span className="security-label">TRUST & AUTHORIZATION</span>

            <h2>Authorized Testing. Responsible Assessment.</h2>

            <p>
              All testing is performed only on systems for which the client has
              explicit authority and permission. Assessment scope, testing
              boundaries and rules of engagement are agreed before work begins.
            </p>
          </div>
        </div>
      </section>

      <section className="security-section">
        <div className="security-container">
          <div className="security-heading">
            <span className="security-label">COMMON QUESTIONS</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="security-faq-list">
            {faqs.map((faq, index) => (
              <details className="security-faq" key={index}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="security-cta">
        <div className="security-container">
          <span className="security-label">LET'S WORK TOGETHER</span>

          <h2>Ready to Understand Your Security Risks?</h2>

          <p>
            Discuss your environment, assessment objectives and authorization
            requirements with our team.
          </p>

          <Link to="/contact" className="security-btn">
            Request Security Assessment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Security;

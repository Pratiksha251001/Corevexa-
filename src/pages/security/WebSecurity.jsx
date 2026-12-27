import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Lock,
  KeyRound,
  Database,
  ShieldCheck,
  FileText,
  CheckCircle,
  ArrowRight,
  ClipboardCheck,
  RefreshCw,
} from "lucide-react";


const focusAreas = [
  {
    icon: KeyRound,
    title: "Authentication & Authorization",
    description:
      "Review login mechanisms, identity verification and authorization controls.",
  },
  {
    icon: Lock,
    title: "Session Management",
    description:
      "Evaluate session handling, timeout policies and session security controls.",
  },
  {
    icon: ShieldCheck,
    title: "Input Validation & Output Handling",
    description:
      "Review how application inputs and outputs are processed and protected.",
  },
  {
    icon: Database,
    title: "Access Control",
    description:
      "Evaluate user permissions, access restrictions and privilege boundaries.",
  },
  {
    icon: Globe,
    title: "API & Integration Security",
    description:
      "Review authorized APIs, integrations and communication security.",
  },
  {
    icon: FileText,
    title: "Security Configuration",
    description:
      "Identify configuration weaknesses and unnecessary information exposure.",
  },
];

const process = [
  "Define application scope, objectives and written permissions.",
  "Confirm test accounts, environments and approved application endpoints.",
  "Review application architecture and security controls.",
  "Validate relevant findings within agreed testing boundaries.",
  "Prepare evidence-based findings and remediation recommendations.",
  "Arrange optional retesting to verify resolved issues.",
];

function WebSecurity() {
  return (
    <main className="web-security-page">
      <section className="web-security-hero">
        <div className="web-security-container">
          <span className="ws-label">COREVEXA CORP / SECURITY ASSESSMENT</span>

          <div className="ws-hero-icon">
            <Globe size={36} />
          </div>

          <h1>Web Application Security Assessment</h1>

          <p>
            Evaluate web application security and identify weaknesses that may
            affect application data, users and business operations. Our
            assessment follows an authorized and evidence-led approach.
          </p>

          <Link to="/contact" className="ws-btn">
            Request an Assessment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="ws-section">
        <div className="web-security-container">
          <div className="ws-heading">
            <span className="ws-label">ASSESSMENT OVERVIEW</span>
            <h2>What We Assess</h2>
            <p>
              We review important application security areas to understand
              weaknesses, evaluate risks and recommend improvements.
            </p>
          </div>

          <div className="ws-grid">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="ws-card" key={index}>
                  <div className="ws-card-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ws-section ws-light">
        <div className="web-security-container">
          <div className="ws-heading">
            <span className="ws-label">ASSESSMENT METHODOLOGY</span>
            <h2>How the Assessment Works</h2>
            <p>
              Every engagement follows an agreed scope and controlled validation
              process.
            </p>
          </div>

          <div className="ws-process">
            {process.map((item, index) => (
              <div className="ws-process-item" key={index}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ws-section">
        <div className="web-security-container">
          <div className="ws-info-grid">
            <div className="ws-info-card">
              <div className="ws-info-icon">
                <ClipboardCheck size={30} />
              </div>

              <h2>Assessment Scope</h2>

              <p>
                The application, APIs, test accounts and environments included
                in the assessment are agreed before work begins. Third-party
                services are excluded unless separately authorized.
              </p>
            </div>

            <div className="ws-info-card">
              <div className="ws-info-icon">
                <FileText size={30} />
              </div>

              <h2>Reporting & Findings</h2>

              <p>
                Findings may include technical details, relevant evidence,
                severity classification, potential impact and practical
                remediation recommendations.
              </p>
            </div>

            <div className="ws-info-card">
              <div className="ws-info-icon">
                <RefreshCw size={30} />
              </div>

              <h2>Retesting & Verification</h2>

              <p>
                Optional verification can be arranged to review whether
                identified issues have been addressed successfully.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ws-authorization">
        <div className="web-security-container">
          <ShieldCheck size={38} className="ws-auth-icon" />

          <h2>Authorized Application Testing Only</h2>

          <p>
            Testing is conducted only on web applications and related systems
            for which explicit written authorization has been provided. Testing
            boundaries and permissions are agreed before the assessment begins.
          </p>
        </div>
      </section>

      <section className="ws-cta">
        <div className="web-security-container">
          <span className="ws-label">START A CONVERSATION</span>

          <h2>Strengthen Your Web Application Security</h2>

          <p>
            Discuss your application, assessment objectives and authorization
            requirements with our team.
          </p>

          <Link to="/contact" className="ws-btn">
            Request Web Security Assessment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default WebSecurity;

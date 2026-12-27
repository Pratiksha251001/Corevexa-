function Disclosure() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <p className="legal-label">SECURITY</p>

          <h1>Responsible Disclosure</h1>

          <p>
            We appreciate responsible security research that helps protect
            Corevexa systems and users.
          </p>

          <span>Version 1.0 | 23 December 2026</span>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <div className="legal-section">
            <h2>1. Our Commitment</h2>
            <p>
              Corevexa values the security of its website, systems and digital
              services. We encourage responsible reporting of suspected security
              vulnerabilities.
            </p>
          </div>

          <div className="legal-section">
            <h2>2. Scope</h2>
            <p>
              This policy applies only to systems explicitly owned or operated
              by Corevexa and specifically included in our authorized disclosure
              scope.
            </p>
            <p>
              Third-party websites, platforms and services are not included
              unless explicitly authorized by their respective owners.
            </p>
          </div>

          <div className="legal-section">
            <h2>3. How to Report a Vulnerability</h2>
            <p>
              If you identify a potential security issue, submit a responsible
              disclosure report through our established security contact
              channel.
            </p>
            <p>Your report should include:</p>

            <ul>
              <li>Description of the suspected vulnerability.</li>
              <li>Affected Corevexa-owned system or URL.</li>
              <li>Potential security impact.</li>
              <li>Steps required to reproduce the issue safely.</li>
              <li>Supporting screenshots or evidence, if available.</li>
            </ul>

            <p>Security contact: [Verified Security Email]</p>
          </div>

          <div className="legal-section">
            <h2>4. Testing Restrictions</h2>
            <p>
              Security researchers must follow responsible testing practices.
            </p>

            <ul>
              <li>Do not access or extract private user data.</li>
              <li>Do not disrupt website or service availability.</li>
              <li>Do not install persistent access mechanisms.</li>
              <li>Do not conduct social engineering attacks.</li>
              <li>
                Do not access systems beyond what is necessary to demonstrate a
                finding.
              </li>
              <li>Do not test third-party systems without authorization.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>5. Researcher Privacy</h2>
            <p>
              Information submitted by researchers will be used to review,
              investigate and communicate about the reported security issue.
            </p>
            <p>
              We aim to handle security reports and researcher information
              confidentially, subject to applicable legal obligations.
            </p>
          </div>

          <div className="legal-section">
            <h2>6. Acknowledgement and Triage</h2>
            <p>
              Our security team will review submitted reports and assess their
              validity, severity and potential impact.
            </p>
            <p>
              We will communicate with researchers when additional information
              is required and provide updates where reasonably possible.
            </p>
          </div>

          <div className="legal-section">
            <h2>7. Remediation and Disclosure</h2>
            <p>
              Confirmed vulnerabilities will be evaluated for appropriate
              remediation.
            </p>
            <p>
              Public disclosure should be coordinated with Corevexa after
              reasonable time has been provided to investigate and address the
              reported issue.
            </p>
          </div>

          <div className="legal-section">
            <h2>8. Out-of-Scope Systems</h2>
            <p>
              Third-party services, external hosting platforms, customer-owned
              systems and unrelated infrastructure are outside this policy
              unless explicitly authorized.
            </p>
          </div>

          <div className="legal-section">
            <h2>9. Contact Information</h2>
            <p>
              For security-related reports, use the verified security contact
              channel:
            </p>
            <p>Email: [Verified Security Email]</p>
            <p>Company: Corevexa Corp</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Disclosure;

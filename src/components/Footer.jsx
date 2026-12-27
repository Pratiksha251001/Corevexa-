import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-column footer-about">
          <h2 className="footer-logo">COREVEXA</h2>

          <p>Engineering Intelligence. Securing Digital Futures.</p>

          <p className="footer-description">
            Corevexa Corp delivers technology-driven solutions to help
            businesses build, protect, and grow their digital future.
          </p>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Services */}

        <div className="footer-column">
          <h3>Our Services</h3>

          <ul>
            <li>
              <Link to="/services">All Services</Link>
            </li>
            <li>
              <Link to="/services/software-development">
                Software Development
              </Link>
            </li>
            <li>
              <Link to="/services/web-development">Web Development</Link>
            </li>
            <li>
              <Link to="/services/cybersecurity">Cybersecurity Services</Link>
            </li>
            <li>
              <Link to="/services/it-infrastructure">IT Infrastructure</Link>
            </li>
            <li>
              <Link to="/services/research-innovation">
                Technology Research & Innovation
              </Link>
            </li>
          </ul>
        </div>

        {/* Security  */}
        <div className="footer-column">
          <h3>Security Assessment</h3>

          <ul>
            <li>
              <Link to="/security-assessment">Overview</Link>
            </li>
            <li>
              <Link to="/security-assessment/web-security">
                Web Application Security
              </Link>
            </li>
            <li>
              <Link to="/security-assessment/network-security">
                Network Security
              </Link>
            </li>
            <li>
              <Link to="/security-assessment/infrastructure">
                IT Infrastructure
              </Link>
            </li>
            <li>
              <Link to="/security-assessment/mobile-security">
                Mobile Application Security
              </Link>
            </li>
            <li>
              <Link to="/security-assessment/cloud-security">
                Cloud Security
              </Link>
            </li>
            <li>
              <Link to="/security-assessment/vapt">
                Vulnerability Assessment & Penetration Testing
              </Link>
            </li>
          </ul>
        </div>

        {/* Research & DRAVOX */}
        <div className="footer-column">
          <h3>Research & Intelligence</h3>

          <ul>
            <li>
              <Link to="/research">Research Overview</Link>
            </li>
            <li>
              <Link to="/research/digital-investigation">
                Digital Forensics & Investigation Technology
              </Link>
            </li>
            <li>
              <Link to="/dravox">DRAVOX Overview</Link>
            </li>
            <li>
              <Link to="/dravox/cyber-intelligence">
                Cyber Intelligence Unit
              </Link>
            </li>
            <li>
              <Link to="/dravox/investigation-systems">
                Digital Investigation Systems
              </Link>
            </li>
            <li>
              <Link to="/dravox/security-operations">Security Operations</Link>
            </li>
            <li>
              <Link to="/dravox/special-research">
                Special Operations Research
              </Link>
            </li>
          </ul>
        </div>

        {/* Portfolio, Work With Us, and Contact */}
        <div className="footer-column">
          <h3>Portfolio & Work With Us</h3>

          <ul>
            <li>
              <Link to="/portfolio">Portfolio & Case Studies</Link>
            </li>
            <li>
              <Link to="/partnerships">Partnerships</Link>
            </li>
            <li>
              <Link to="/careers">Careers</Link>
            </li>
          </ul>

          <h3>Contact Us</h3>
          <p>Email: info@corevexa.com</p>
          <p>Website: www.corevexa.com</p>

          <Link to="/contact" className="footer-contact-link">
            Contact Us →
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 Corevexa Corp. All rights reserved.</p>
          <nav className="footer-legal" aria-label="Legal links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/responsible-disclosure">Disclosure</Link>
            <Link to="/sitemap">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

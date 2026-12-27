import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/services/Services";

// Service Pages
import SoftwareDevelopment from "../pages/services/SoftwareDevelopment";
import WebDevelopment from "../pages/services/WebDevelopment";
import CybersecurityServices from "../pages/services/CybersecurityServices";
import ITInfrastructure from "../pages/services/ITInfrastructure";
import TechnologyResearch from "../pages/services/TechnologyResearch";
//security
import SecurityAssessment from "../pages/security/Security.jsx";
import WebSecurity from "../pages/security/WebSecurity";
import NetworkSecurity from "../pages/security/NetworkSecurity";
import InfrastructureAssessment from "../pages/security/InfrastructureAssessment";
import MobileSecurity from "../pages/security/MobileSecurity";
import CloudSecurity from "../pages/security/CloudSecurity";
import VAPT from "../pages/security/VAPT";
//research
import Research from "../pages/research/ResearchOverview";
import DigitalInvestigation from "../pages/research/DigitalInvestigation";
import Dravox from "../pages/dravox/Dravox";
import CyberIntelligence from "../pages/dravox/CyberIntelligence";
import InvestigationSystems from "../pages/dravox/InvestigationSystems";
import SecurityOperations from "../pages/dravox/SecurityOperations";
import SpecialResearch from "../pages/dravox/SpecialResearch";
//work with us
import Portfolio from "../pages/Portfolio";
import Partnerships from "../pages/Partnerships";
import Careers from "../pages/Careers";
// Legal Pages
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsConditions from "../pages/TermsConditions";
import Disclosure from "../pages/Disclosure";
import Contact from "../pages/Contact";

function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/services" element={<Services />} />

      <Route
        path="/services/software-development"
        element={<SoftwareDevelopment />}
      />

      <Route path="/services/web-development" element={<WebDevelopment />} />

      <Route
        path="/services/cybersecurity"
        element={<CybersecurityServices />}
      />

      <Route
        path="/services/it-infrastructure"
        element={<ITInfrastructure />}
      />

      <Route
        path="/services/research-innovation"
        element={<TechnologyResearch />}
      />

      <Route path="/software-development" element={<SoftwareDevelopment />} />

      <Route path="/web-development" element={<WebDevelopment />} />

      <Route path="/cybersecurity" element={<CybersecurityServices />} />

      <Route path="/it-infrastructure" element={<ITInfrastructure />} />

      <Route path="/research" element={<Research />} />

      <Route
        path="/research/digital-investigation"
        element={<DigitalInvestigation />}
      />

      <Route path="/security-assessment" element={<SecurityAssessment />} />
      <Route
        path="/security-assessment/web-security"
        element={<WebSecurity />}
      />
      <Route
        path="/security-assessment/network-security"
        element={<NetworkSecurity />}
      />
      <Route
        path="/security-assessment/infrastructure"
        element={<InfrastructureAssessment />}
      />
      <Route
        path="/security-assessment/mobile-security"
        element={<MobileSecurity />}
      />
      <Route
        path="/security-assessment/cloud-security"
        element={<CloudSecurity />}
      />
      <Route path="/security-assessment/vapt" element={<VAPT />} />

      <Route path="/dravox" element={<Dravox />} />
      <Route
        path="/dravox/cyber-intelligence"
        element={<CyberIntelligence />}
      />
      <Route
        path="/dravox/investigation-systems"
        element={<InvestigationSystems />}
      />
      <Route
        path="/dravox/security-operations"
        element={<SecurityOperations />}
      />
      <Route path="/dravox/special-research" element={<SpecialResearch />} />

      <Route path="/portfolio/:projectId" element={<Portfolio />} />

      <Route path="/portfolio" element={<Portfolio />} />

      <Route path="/partnerships" element={<Partnerships />} />

      <Route path="/careers" element={<Careers />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="/privacy-policy" element={<PrivacyPolicy />} />

      <Route path="/terms" element={<TermsConditions />} />

      <Route path="/responsible-disclosure" element={<Disclosure />} />
      <Route path="/*" element={"404 Not Found"} />
    </Routes>
  );
}
export default AppRoutes;

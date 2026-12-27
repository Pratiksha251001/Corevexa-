import React, { useState } from "react";
import {
  Code2,
  ShieldCheck,
  Rocket,
  Building2,
  GraduationCap,
  Microscope,
  Settings,
  ArrowUpRight,
} from "lucide-react";
const partnershipCategories = [
  {
    icon: Code2,
    title: "IT & Software Companies",
    description:
      "Collaborate on software engineering, development and technology delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Firms",
    description:
      "Work together on security research, assessments and cybersecurity solutions.",
  },
  {
    icon: Rocket,
    title: "Technology Startups",
    description:
      "Support innovative ideas through technical expertise and development.",
  },
  {
    icon: Building2,
    title: "Enterprise Organizations",
    description:
      "Build scalable technology solutions for enterprise requirements.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions",
    description:
      "Encourage technical learning, knowledge sharing and research initiatives.",
  },
  {
    icon: Microscope,
    title: "Research Organizations",
    description:
      "Explore research opportunities and collaborative technology development.",
  },
  {
    icon: Settings,
    title: "IT Service Providers",
    description: "Extend service capabilities through technical collaboration.",
  },
];

const collaborationModels = [
  "Software Development Outsourcing",
  "White-label Development Partnerships",
  "Technical Project Collaboration",
  "Cybersecurity Research Collaboration",
  "Enterprise Technology Integration",
  "Long-term Development Partnerships",
];

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "Python",
  "Java",
  "PHP",
  "MySQL",
  "MongoDB",
  "Cloud Technologies",
  "Cybersecurity",
  "API Development",
  "UI/UX Design",
];

function Partnerships() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    partnershipType: "",
    summary: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSuccessMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage("Thank you! Your form is complete.");
    setFormData({
      name: "",
      organization: "",
      email: "",
      phone: "",
      partnershipType: "",
      summary: "",
    });
  };

  return (
    <main className="partnership-page">
      {/* Hero */}
      <section className="partnership-hero">
        <div className="partnership-hero-content">
          <span className="section-tag">PARTNERSHIPS & COLLABORATION</span>
          <h1>Building Strong Technology Partnerships.</h1>
          <p>
            We welcome collaboration with technology companies, IT agencies,
            software firms, cybersecurity organizations, educational
            institutions and enterprises to create meaningful technology
            solutions.
          </p>
          <a href="#partnership-form" className="primary-btn">
            Become a Partner{" "}
            <span>
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </section>

      {/* Partnership Categories */}
      <section className="partnership-section">
        <div className="section-heading">
          <span className="section-tag">WHO WE COLLABORATE WITH</span>
          <h2>Partnership Opportunities</h2>
          <p>
            We are interested in building productive relationships across
            different areas of the technology ecosystem.
          </p>
        </div>

        <div className="partnership-card-grid">
          {partnershipCategories.map((item, index) => (
            <article className="partnership-card" key={index}>
              <div className="partnership-icon">
                <item.icon size={30} aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Collaboration Models */}
      <section className="collaboration-section">
        <div className="section-heading">
          <span className="section-tag">HOW WE WORK TOGETHER</span>
          <h2>Our Collaboration Models</h2>
          <p>
            Flexible collaboration approaches designed around project
            requirements and shared objectives.
          </p>
        </div>

        <div className="collaboration-grid">
          {collaborationModels.map((model, index) => (
            <div className="collaboration-item" key={index}>
              <span>0{index + 1}</span>
              <h3>{model}</h3>
              <span className="model-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Ecosystem */}
      <section className="technology-section">
        <div className="section-heading">
          <span className="section-tag">OUR TECHNOLOGY ECOSYSTEM</span>
          <h2>Technologies We Work With</h2>
          <p>
            A selection of technologies and technical domains that support our
            development and engineering capabilities.
          </p>
        </div>

        <div className="technology-list">
          {technologies.map((technology, index) => (
            <span className="technology-tag" key={index}>
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Partnership Form */}
      <section className="partnership-form-section" id="partnership-form">
        <div className="form-intro">
          <span className="section-tag">LET'S WORK TOGETHER</span>
          <h2>Start a Partnership Conversation.</h2>
          <p>
            Tell us about your organization and collaboration idea. Our team can
            review your enquiry and discuss possible opportunities.
          </p>
        </div>

        <form className="partnership-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Organization *</label>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Company or organization"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Business Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number (Optional)</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Partnership Type *</label>
            <select
              name="partnershipType"
              value={formData.partnershipType}
              onChange={handleChange}
              required
            >
              <option value="">Select partnership type</option>
              {collaborationModels.map((model, index) => (
                <option value={model} key={index}>
                  {model}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Collaboration Summary *</label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Tell us about your collaboration idea..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="primary-btn form-submit">
            Submit Partnership Enquiry{" "}
            <span>
              <ArrowUpRight size={18} />
            </span>
          </button>
          {successMessage && (
            <p className="form-success-message" role="alert">
              {successMessage}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Partnerships;

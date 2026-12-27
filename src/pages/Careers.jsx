import React, { useState } from "react";
import {
  Search,
  ShieldCheck,
  ClipboardList,
  Target,
  Scale,
  Lightbulb,
  Handshake,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const workCulture = [
  {
    icon: Search,
    title: "Research Before Development",
    description:
      "We value research, planning and understanding before building solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    description:
      "Security and responsible engineering are considered throughout development.",
  },
  {
    icon: ClipboardList,
    title: "Documentation-Driven",
    description:
      "We believe clear documentation improves teamwork and project execution.",
  },
  {
    icon: Target,
    title: "Quality-Focused Engineering",
    description:
      "We emphasize reliability, maintainability and attention to detail.",
  },
  {
    icon: Scale,
    title: "Responsible Technology",
    description:
      "We encourage ethical practices and responsible technology development.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description: "We value learning, experimentation and improvement.",
  },
  {
    icon: Handshake,
    title: "Professional Communication",
    description:
      "We promote transparent communication and effective collaboration.",
  },
];

const technicalDomains = [
  "Software Engineers",
  "Frontend Developers",
  "Backend Developers",
  "Full-Stack Developers",
  "Cybersecurity Researchers",
  "Security Analysts",
  "Digital Forensics Researchers",
  "Infrastructure Engineers",
  "Project & Operations Management",
];

const recruitmentSteps = [
  {
    number: "01",
    title: "Application Review",
    description: "We review your application, experience and relevant skills.",
  },
  {
    number: "02",
    title: "Initial Screening",
    description:
      "A preliminary discussion to understand your background and interests.",
  },
  {
    number: "03",
    title: "Technical Assessment",
    description:
      "A role-relevant assessment may be conducted where applicable.",
  },
  {
    number: "04",
    title: "Interview",
    description:
      "Discuss your experience, approach and potential contribution.",
  },
  {
    number: "05",
    title: "Checks & Verification",
    description:
      "Reference or eligibility checks may be completed where applicable.",
  },
  {
    number: "06",
    title: "Offer & Onboarding",
    description:
      "Selected candidates proceed to the offer and onboarding stage.",
  },
];

function Careers() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    skills: "",
    experience: "",
    resume: "",
    availability: "",
    motivation: "",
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

    setSuccessMessage("Form Submitted Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      skills: "",
      experience: "",
      resume: "",
      availability: "",
      motivation: "",
    });
  };

  return (
    <main className="careers-page">
      <section className="careers-hero">
        <div className="careers-hero-content">
          <span className="section-tag">CAREERS AT COREVEXA</span>
          <h1>Engineering with Purpose.</h1>
          <p>
            Be part of a technology-focused environment built around structured
            teamwork, research-driven thinking, continuous learning and
            professional execution.
          </p>
          <a href="#application-form" className="primary-btn">
            Explore Opportunities <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="careers-section">
        <div className="section-heading">
          <span className="section-tag">OUR WORK CULTURE</span>
          <h2>How We Approach Our Work</h2>
          <p>
            We believe strong engineering starts with the right mindset,
            responsible practices and a commitment to quality.
          </p>
        </div>

        <div className="culture-grid">
          {workCulture.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="culture-card" key={index}>
                <div className="culture-icon">
                  <Icon size={30} aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="career-domains-section">
        <div className="section-heading">
          <span className="section-tag">TECHNICAL DOMAINS</span>
          <h2>Areas of Expertise</h2>
          <p>
            We welcome interest from professionals and learners across a range
            of technology disciplines.
          </p>
        </div>

        <div className="domain-grid">
          {technicalDomains.map((domain, index) => (
            <div className="domain-item" key={index}>
              <span>
                <Sparkles />
              </span>
              {domain}
            </div>
          ))}
        </div>
      </section>

      <section className="openings-section">
        <div className="section-heading">
          <span className="section-tag">JOIN OUR TEAM</span>
          <h2>Open Positions</h2>
          <p>Explore current opportunities at Corevexa.</p>
        </div>

        <div className="no-openings">
          <div className="no-openings-icon">
            <Sparkles />
          </div>
          <h3>No Open Positions Currently</h3>
          <p>
            We do not have any active vacancies listed at the moment. You can
            still share your profile with us for future opportunities.
          </p>
          <a href="#application-form" className="secondary-btn">
            Submit Your Profile <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="recruitment-section">
        <div className="section-heading">
          <span className="section-tag">OUR RECRUITMENT PROCESS</span>
          <h2>What to Expect</h2>
          <p>
            Our recruitment process is designed to understand your skills,
            experience and suitability for the role.
          </p>
        </div>

        <div className="recruitment-grid">
          {recruitmentSteps.map((step, index) => (
            <article className="recruitment-card" key={index}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="application-section" id="application-form">
        <div className="application-intro">
          <span className="section-tag">CAREER APPLICATION</span>
          <h2>Take the Next Step.</h2>
          <p>
            Interested in working with Corevexa? Share your details, skills and
            career interests with us.
          </p>
        </div>

        <form className="career-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>Interested Role *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="">Select a role</option>
                {technicalDomains.map((domain, index) => (
                  <option value={domain} key={index}>
                    {domain}
                  </option>
                ))}
                <option value="Internship">Internship</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Skills *</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. React, Python, Cybersecurity"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Experience *</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
              >
                <option value="">Select experience</option>
                <option value="Fresher">Fresher</option>
                <option value="Less than 1 year">Less than 1 year</option>
                <option value="1-3 years">1-3 years</option>
                <option value="3-5 years">3-5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </div>

            <div className="form-group">
              <label>Availability *</label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                required
              >
                <option value="">Select availability</option>
                <option value="Immediately">Immediately</option>
                <option value="Within 15 days">Within 15 days</option>
                <option value="Within 30 days">Within 30 days</option>
                <option value="Within 60 days">Within 60 days</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Resume / Portfolio Link *</label>
            <input
              type="url"
              name="resume"
              value={formData.resume}
              onChange={handleChange}
              placeholder="https://yourportfolio.com or resume link"
              required
            />
          </div>

          <div className="form-group">
            <label>Why would you like to work with Corevexa? *</label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleChange}
              placeholder="Tell us about your interests and motivation..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="primary-btn form-submit">
            Submit Application <ArrowRight size={18} />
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

export default Careers;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import contactVisual from "../assets/contact-visual.svg";
import sendContactEmail from "../contact.js";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";

const initialForm = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  contactNumber: "",
  serviceRequired: "",
  projectDescription: "",
  projectBudget: "",
  consent: false,
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [formStatus, setFormStatus] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setFormStatus("");
    setStatusMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!formData.consent) {
      setFormStatus("error");
      setStatusMessage("Please accept the privacy policy.");
      return;
    }

    setIsSubmitting(true);
    setFormStatus("");
    setStatusMessage("");

    try {
      await sendContactEmail(formData);

      setFormStatus("success");
      setStatusMessage(
        "Thank you! Your enquiry has been sent successfully. Our team will review your request.",
      );

      setFormData(initialForm);
    } catch (error) {
      console.error("EmailJS error:", error);

      setFormStatus("error");
      setStatusMessage(
        "Unable to send your enquiry right now. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-container contact-hero-grid">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">
              <MessageSquare size={16} />
              CONTACT COREVEXA
            </span>

            <h1>
              Let’s Build Something
              <span> Advanced.</span>
            </h1>

            <p>
              Have a technology challenge or a project in mind? Discuss
              enterprise software, custom web applications, cybersecurity
              assessments, or long-term technology partnerships with our team.
            </p>

            <a href="#contact-form" className="contact-primary-btn">
              Start a Conversation <ArrowRight size={17} />
            </a>
          </div>

          <div className="contact-hero-visual">
            <img
              src={contactVisual}
              alt="Corevexa business and secure communication services"
            />
          </div>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span className="contact-section-label">GET IN TOUCH</span>
            <h2>Contact Information</h2>
            <p>
              Reach out through the official business communication channels.
            </p>
          </div>

          <div className="contact-info-grid">
            <article className="contact-info-card">
              <div className="contact-info-icon">
                <Mail size={23} />
              </div>
              <h3>Business Email</h3>
              <p>For project enquiries and business discussions.</p>
              <a href="mailto:pratikshaparise04@gmail.com">
                pratikshaparise04@gmail.com
              </a>
            </article>

            <article className="contact-info-card">
              <div className="contact-info-icon">
                <Phone size={23} />
              </div>
              <h3>Phone</h3>
              <p>Contact the authorized business team.</p>
              <span>[ Business Phone]</span>
            </article>

            <article className="contact-info-card">
              <div className="contact-info-icon">
                <MapPin size={23} />
              </div>
              <h3>Business Address</h3>
              <p>Official business correspondence address.</p>
              <span>[Business Address]</span>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-form-section" id="contact-form">
        <div className="contact-container contact-form-grid">
          <div className="contact-form-sidebar">
            <span className="contact-section-label">PROJECT ENQUIRY</span>

            <h2>
              Tell Us About
              <span> Your Project.</span>
            </h2>

            <p>
              Share a few details about your requirements. This helps us
              understand your objectives and the type of support you need.
            </p>

            <div className="contact-sidebar-points">
              <div>
                <CheckCircle2 size={19} />
                <span>Enterprise technology solutions</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Custom development requirements</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Cybersecurity and assessment enquiries</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Technology partnerships</span>
              </div>
            </div>

            <div className="contact-privacy-note">
              <ShieldCheck size={22} />

              <div>
                <strong>Privacy Matters</strong>
                <p>
                  Share only information relevant to your enquiry. Your
                  information will be used to respond to your request.
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <h3>Send an Enquiry</h3>
              <p>Fields marked with * are required.</p>
            </div>

            <div className="contact-fields-grid">
              <div className="contact-field">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="companyName">Company Name</label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={handleChange}
                  maxLength={150}
                  autoComplete="organization"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="businessEmail">Business Email *</label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.businessEmail}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contactNumber">Contact Number *</label>
                <input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  placeholder="Enter contact number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  maxLength={20}
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="serviceRequired">Service Required *</label>

                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  value={formData.serviceRequired}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Enterprise Software">
                    Enterprise Software
                  </option>
                  <option value="Custom Web Application">
                    Custom Web Application
                  </option>
                  <option value="Cybersecurity Assessment">
                    Cybersecurity Assessment
                  </option>
                  <option value="VAPT">VAPT</option>
                  <option value="Cloud Security">Cloud Security</option>
                  <option value="Technology Partnership">
                    Technology Partnership
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="projectBudget">Estimated Project Budget</label>

                <select
                  id="projectBudget"
                  name="projectBudget"
                  value={formData.projectBudget}
                  onChange={handleChange}
                >
                  <option value="">Select estimated budget</option>
                  <option value="Not decided">Not decided yet</option>
                  <option value="Below ₹1 Lakh">Below ₹1 Lakh</option>
                  <option value="₹1 Lakh – ₹5 Lakhs">₹1 Lakh – ₹5 Lakhs</option>
                  <option value="₹5 Lakhs – ₹10 Lakhs">
                    ₹5 Lakhs – ₹10 Lakhs
                  </option>
                  <option value="₹10 Lakhs – ₹25 Lakhs">
                    ₹10 Lakhs – ₹25 Lakhs
                  </option>
                  <option value="Above ₹25 Lakhs">Above ₹25 Lakhs</option>
                  <option value="Prefer to discuss">Prefer to discuss</option>
                </select>
              </div>

              <div className="contact-field contact-field-full">
                <label htmlFor="projectDescription">
                  Project Description *
                </label>

                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows="5"
                  placeholder="Tell us about your project, objectives, requirements, and expected outcomes..."
                  value={formData.projectDescription}
                  onChange={handleChange}
                  maxLength={3000}
                  required
                />

                <span className="contact-character-count">
                  {formData.projectDescription.length}/3000
                </span>
              </div>
            </div>

            <label className="contact-consent">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
              />

              <span>
                I agree to the processing of my information for the purpose of
                responding to this enquiry and acknowledge the{" "}
                <Link to="/privacy-policy">Privacy Notice</Link>. *
              </span>
            </label>

            {formStatus && (
              <div
                className={`contact-form-status contact-status-${formStatus}`}
                role="status"
                aria-live="polite"
              >
                {formStatus === "error" ? (
                  <AlertCircle size={19} />
                ) : (
                  <CheckCircle2 size={19} />
                )}

                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
            </button>

            <p className="contact-form-disclaimer">
              Your enquiry will be submitted securely through our email service.
            </p>
          </form>
        </div>
      </section>

      <section className="contact-cta-section">
        <div className="contact-container contact-cta-content">
          <div>
            <span className="contact-section-label">LET'S CONNECT</span>

            <h2>Discuss Your Project With Corevexa.</h2>

            <p>
              Start a conversation about your business goals and technology
              requirements.
            </p>
          </div>

          <a href="#contact-form" className="contact-primary-btn">
            Send Your Enquiry <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;

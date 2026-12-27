import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import portfolioVisual from "../assets/portfolio-visual.svg";
import {
  ArrowLeft,
  Code2,
  Building2,
  LayoutDashboard,
  ShieldCheck,
  Workflow,
  Search,
  ArrowUpRight,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Business Management Platform",
    category: "Business Management Systems",
    description:
      "Organizes business operations, records, and daily workflows in one platform.",
    icon: Building2,
    technologies: ["React", "Node.js", "Database"],
    scope:
      "Business operations management, centralized records and workflow organization.",
  },
  {
    id: 2,
    title: "Enterprise Operations Dashboard",
    category: "Dashboard Development",
    description:
      "Presents enterprise operations in a clear, data-driven dashboard.",
    icon: LayoutDashboard,
    technologies: ["React", "JavaScript", "Charts"],
    scope: "Dashboard interface, data visualization and operational reporting.",
  },
  {
    id: 3,
    title: "Secure Web Application",
    category: "Web Applications",
    description:
      "Demonstrates a security-conscious web application with backend integration.",
    icon: ShieldCheck,
    technologies: ["React", "Node.js", "Web Security"],
    scope:
      "Web application interface, backend integration and security-focused development.",
  },
  {
    id: 4,
    title: "Enterprise Workflow System",
    category: "Enterprise Software",
    description:
      "Coordinates enterprise processes through connected digital workflows.",
    icon: Workflow,
    technologies: ["React", "API Integration", "Database"],
    scope: "Workflow organization, process management and system integration.",
  },
  {
    id: 5,
    title: "Digital Investigation Workspace",
    category: "Investigation Technology",
    description:
      "Organizes digital case records in a structured investigation workspace.",
    icon: Search,
    technologies: ["React", "Data Management", "UI Design"],
    scope:
      "Case record organization, information management and workspace design.",
  },
  {
    id: 6,
    title: "Business Process Automation",
    category: "Automation Systems",
    description:
      "Automates repetitive business tasks and connects routine workflows.",
    icon: Code2,
    technologies: ["JavaScript", "API Integration", "Automation"],
    scope: "Process automation concepts and workflow integration.",
  },
  {
    id: 7,
    title: "Cybersecurity Assessment Interface",
    category: "Cybersecurity Projects",
    description:
      "Organizes security assessment findings in a focused reporting interface.",
    icon: ShieldCheck,
    technologies: ["React", "Security Concepts", "UI Design"],
    scope:
      "Assessment information organization and security reporting interface.",
  },
];

const filters = [
  "All Projects",
  "Web Applications",
  "Enterprise Software",
  "Business Management Systems",
  "Dashboard Development",
  "Cybersecurity Projects",
  "Automation Systems",
  "Investigation Technology",
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const { projectId } = useParams();

  let filteredProjects = projects;

  if (activeFilter !== "All Projects") {
    filteredProjects = projects.filter((project) => {
      return project.category === activeFilter;
    });
  }

  if (projectId) {
    const project = projects.find(({ id }) => String(id) === projectId);

    if (!project) {
      return (
        <main className="portfolio-page">
          <section className="portfolio-project-detail">
            <h1>Project Not Found</h1>
            <Link to="/portfolio" className="portfolio-detail-back">
              Back to Portfolio
            </Link>
          </section>
        </main>
      );
    }

    const ProjectIcon = project.icon;

    return (
      <main className="portfolio-page">
        <article className="portfolio-project-detail">
          <Link to="/portfolio" className="portfolio-detail-back">
            <ArrowLeft size={17} aria-hidden="true" />
            All Projects
          </Link>

          <div className="portfolio-detail-layout">
            <div className="portfolio-detail-visual" aria-hidden="true">
              <ProjectIcon size={76} strokeWidth={1.4} />
            </div>

            <div className="portfolio-detail-body">
              <span className="portfolio-tag">{project.category}</span>
              <h1>{project.title}</h1>
              <p>{project.description}</p>

              <h2>Project Scope</h2>
              <p>{project.scope}</p>

              <h2>Technologies</h2>
              <div className="portfolio-detail-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <p className="portfolio-detail-status">
                Internal demonstration concept; not a verified client delivery
                or business outcome.
              </p>
            </div>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="portfolio-page">
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <span className="portfolio-tag">OUR PORTFOLIO</span>

          <h1>
            Ideas Into <span>Intelligent Solutions.</span>
          </h1>

          <p>
            Explore selected technology concepts and internal demonstrations
            across software engineering, enterprise platforms, cybersecurity,
            automation and digital investigation technology.
          </p>

          <a href="#portfolio-projects" className="portfolio-primary-btn">
            Explore Our Work <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="portfolio-hero-visual">
          <img
            src={portfolioVisual}
            alt="Corevexa engineering, security and innovation"
          />
        </div>
      </section>

      <section className="portfolio-intro">
        <span className="portfolio-tag">WHAT WE BUILD</span>
        <h2>Technology Built Around Real Requirements.</h2>
        <p>
          Our work reflects a structured approach to technology development,
          combining engineering practices, research-driven thinking and
          responsible implementation.
        </p>
      </section>

      <section className="portfolio-projects-section" id="portfolio-projects">
        <div className="portfolio-section-heading">
          <div>
            <span className="portfolio-tag">SELECTED WORK</span>
            <h2>Projects & Demonstrations</h2>
            <p>Explore our technology concepts across different domains.</p>
          </div>

          <span className="portfolio-project-count">
            {filteredProjects.length} Projects
          </span>
        </div>

        <div className="portfolio-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`portfolio-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <article className="portfolio-card" key={project.id}>
                <div className="portfolio-card-visual" aria-hidden="true">
                  <ProjectIcon size={48} strokeWidth={1.5} />
                </div>

                <div className="portfolio-card-content">
                  <div className="portfolio-card-meta">
                    <span>{project.category}</span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <Link
                    to={`/portfolio/${project.id}`}
                    className="portfolio-details-link"
                  >
                    View Project Details
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="portfolio-case-section">
        <div className="portfolio-case-content">
          <span className="portfolio-tag">OUR APPROACH</span>
          <h2>Understanding the Work Behind Every Solution.</h2>
          <p>
            A complete case study can document the project context, challenge,
            solution scope, technologies, implementation visuals and verified
            outcomes wherever information is approved for public sharing.
          </p>

          <div className="portfolio-case-points">
            <div>
              <BriefcaseBusiness size={21} />
              <span>Project Overview & Industry</span>
            </div>
            <div>
              <Code2 size={21} />
              <span>Solution Scope & Technologies</span>
            </div>
            <div>
              <ShieldCheck size={21} />
              <span>Project Status & Confidentiality</span>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-cta">
        <span className="portfolio-tag">LET'S COLLABORATE</span>
        <h2>Have a Project in Mind?</h2>
        <p>
          Let's discuss your requirements and explore how Corevexa can
          contribute to your next technology project.
        </p>

        <a href="mailto:info@corevexa.com" className="portfolio-primary-btn">
          <Mail size={18} />
          Discuss Your Project
          <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Portfolio;

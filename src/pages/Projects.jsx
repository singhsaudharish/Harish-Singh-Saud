
import { useState } from "react";
import {
  Github,
  ExternalLink,
  BrainCircuit,
  Code2,
  Globe, 
} from "lucide-react";

const projects = [
  {
    name: "LearnWell",
    category: "Web Apps",
    description:
      "An online educational website.",
    technologies: ["MERN Stack", "React", "Node.js", "MongoDB"],
    icon: Globe,
    status: "Web Project",
    image: "/images/learnwell.png",
    demo: "https://learn-well-rho.vercel.app/",
    github: "https://github.com/singhsaudharish/LearnWell",
  },
  {
    name: "Arcade Game",
    category: "Software",
    description:"A simple arcade multiple game platform.",
    technologies: ["MERN Stack", "React", "Node.js", "MongoDB"],
    icon: "gamepad",
    status: "Personal Project",
    image: "/images/game.png",
    demo: "https://arcade-game-neon.vercel.app/",
    github: "https://github.com/singhsaudharish/Arcade-Game",
  },
  {
    name: "AgriPredict AI",
    category: "AI Projects",
    description:
      "AI-based crop yield prediction and improvement recommendation system.",
    technologies: ["Python", "Machine Learning", "AI"],
    icon: BrainCircuit,
    status: "Academic Project",
    image: "/images/agripredict.png",
    demo: "https://agripredictai-frontend.onrender.com",
    github: "https://github.com/singhsaudharish/AgriPredictAI",
  },
  {
  name: "Mini Linux",
    category: "Software",
    description:
      "An linux-like operating system built in Java.",
    technologies: ["Java"],
    icon: Code2,
    status: "Academic Project",
    image: "/images/mini-linux.png",
    demo: "https://github.com/singhsaudharish/Mini-Linux-OS",
    github: "https://github.com/singhsaudharish/Mini-Linux-OS",
  },
  {
    name:"Ola ride prediction",
    category: "AI Projects",
    description:
      "A machine learning model for predicting Ola ride demand.",
    technologies: ["Python", "Machine Learning"],
    icon: BrainCircuit,
    status: "Academic Project",
    image: "/images/ola.png",
    demo: "https://github.com/singhsaudharish/Ola-ride-prediction-and-forecasting-dashboard",
    github: "https://github.com/singhsaudharish/Ola-ride-prediction-and-forecasting-dashboard",
  },
  {
    name:"Digital Loan",
    category: "web Apps",
    description:
      "A digital loan management system.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: Globe,
    status: "Personal Project",
    image: "/images/loan.png",
    demo: "https://singhsaudharish.github.io/Digital-loan-system/",
    github: "https://github.com/singhsaudharish/Digital-loan-system",
  },
  
  {
    name: "Wastivo AI",
    category: "AI Projects",
    description:
      "AI-powered food waste prediction and smart inventory management.",
    technologies: ["React", "FastAPI", "SQLite"],
    icon: BrainCircuit,
    status: "In Development",
    image: "/images/wastivo.png",
    demo: "",
    github: "",
  },
  {
    name: "SocialMint AI",
    category: "Web Apps",
    description:
      "AI social media manager for small businesses.",
    technologies: ["React", "FastAPI", "Gemini"],
    icon: Globe,
    status: "In Development",
    image: "/images/socialmint.png",
    demo: "",
    github: "",
  },
  {
    name: "Nova AI",
    category: "Software",
    description:
      "An intelligent Gemini-powered conversational assistant.",
    technologies: ["JavaScript", "Node.js", "Gemini API"],
    icon: Code2,
    status: "Personal Project",
    image: "/images/nova.png",
    demo: "",
    github: "",
  },
  {
    name: "Traffic Flow Analyzer",
    category: "Software",
    description:
      "A traffic-flow analysis project with a FastAPI backend.",
    technologies: ["Python", "FastAPI"],
    icon: Code2,
    status: "Development Project",
    image: "/images/traffic-flow.png",
    demo: "",
    github: "",
  },
  
];

export default function Projects() {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Software", "AI Projects", "Web Apps"];

  const filtered =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <section className="inner-page">
      <div className="page-heading">
        <span className="section-label">MY WORK / PORTFOLIO</span>
        <h1>
          My <em>Projects</em>
        </h1>
        <p>
          Explore my software, artificial intelligence
          and web development projects.
        </p>
      </div>

      <div className="filter-row">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "filter active" : "filter"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filtered.map((project, index) => {
          const Icon = project.icon;

          return (
            <article className="project-card" key={project.name}>
              {/* PROJECT IMAGE */}
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.name} project preview`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.classList.add(
                      "project-image-fallback"
                    );
                  }}
                />
                <div className="project-image-overlay">
                  <Icon size={35} />
                  <span>{project.category}</span>
                </div>
              </div>

              {/* PROJECT DETAILS */}
              <div className="project-card-content">
                <div className="project-card-top">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-type">
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="tag-row">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {/* ACTION BUTTONS */}
                <div className="project-actions">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn demo-btn"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-btn demo-btn disabled-btn"
                      disabled
                    >
                      <ExternalLink size={15} />
                      Coming Soon
                    </button>
                  )}

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn github-btn"
                    >
                      <Github size={16} />
                      View Code
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-btn github-btn disabled-btn"
                      disabled
                    >
                      <Github size={16} />
                      Code Soon
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

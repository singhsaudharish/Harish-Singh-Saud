
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  BrainCircuit,
  Globe,
  Download,
  Gamepad2,
  Terminal,
  ExternalLink,
  Sparkles,
} from "lucide-react";

import profileImage from "../assets/profile.webp";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Python",
  "Java",
  "FastAPI",
  "SQLite",
  "Machine Learning",
  "Git & GitHub",
];

const projects = [
  {
    number: "01",
    title: "Learn Well",
    category: "Educational Web Platform",
    description:
      "An online educational platform designed to help students learn programming and explore technology through learning resources.",
    technologies: ["React", "Next.js", "JavaScript"],
    icon: <Globe size={22} />,
    image: "/images/learnwell.png",
    demo: "https://learn-well-rho.vercel.app/",
    github: "",
  },
  {
    number: "02",
    title: "AgriPredict AI",
    category: "Artificial Intelligence",
    description:
      "An AI-powered crop yield prediction system that analyzes agricultural conditions and provides yield estimates and farming recommendations.",
    technologies: ["Python", "Machine Learning", "AI"],
    icon: <BrainCircuit size={22} />,
    image: "/images/agripredict.png",
    demo: "https://agripredictai-frontend.onrender.com",
    github: "https://github.com/singhsaudharish/AgriPredictAI",
  },
  {
    number: "03",
    title: "Arcade Game",
    category: "Gaming & Web Development",
    description:
      "An interactive arcade gaming platform featuring multiple games with an engaging and user-friendly interface.",
    technologies: ["React", "JavaScript", "CSS"],
    icon: <Gamepad2 size={22} />,
    image: "/images/game.png",
    demo: "https://arcade-game-neon.vercel.app/",
    github: "https://github.com/singhsaudharish/Arcade-Game",
  },
  {
    number: "04",
    title: "Mini Linux",
    category: "Operating System",
    description:
      "A Linux-like operating system project developed in Java to explore operating system concepts and command-line functionality.",
    technologies: ["Java", "Operating Systems"],
    icon: <Terminal size={22} />,
    image: "/images/mini-linux.png",
    demo: "https://github.com/singhsaudharish/Mini-Linux-OS",
    github: "https://github.com/singhsaudharish/Mini-Linux-OS",
  },
];
function Home() {
  return (
    <main className="portfolio-home">

      {/* HERO */}
      <section className="ref-hero" id="home">
        <div className="ref-hero-content">
          <span className="ref-availability">
            <span></span>
            Welcome to my portfolio
          </span>

          <p className="ref-greeting">Hi, I'm</p>

          <h1>
            Harish Singh <span>Saud</span>
          </h1>

          <h2>
            Software Developer & AI/ML Enthusiast
          </h2>

          <p className="ref-description">
            I enjoy creating modern web applications and exploring
            artificial intelligence. My goal is to build useful,
            practical digital solutions that solve real-world problems.
          </p>

          
<div className="ref-hero-buttons">

  <a href="#projects" className="ref-button ref-primary">
    View My Work <ArrowUpRight size={18} />
  </a>

  <a href="#contact" className="ref-button ref-secondary">
    Contact Me
  </a>

  <a
    href="/resume.pdf"
    download="Harish-Singh-Saud-Resume.pdf"
    className="ref-button ref-resume"
  >
    <Download size={18} />
    Download Resume
  </a>

</div>


          <div className="ref-socials">
            <a
              href="https://github.com/singhsaudharish"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://linkedin.com/in/harishsingh-saud"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>

            <a href="mailto:singhsaudharish00@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="ref-hero-image">
          <div className="ref-image-glow"></div>

          <img src={profileImage} alt="Harish Singh Saud" />

          <div className="ref-image-label">
            <Code2 size={22} />
            <div>
              <strong>Developer</strong>
              <span>Building ideas with code</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="ref-section" id="about">
        <div className="ref-section-heading">
          <span>ABOUT ME</span>
          <h2>Turning ideas into <em>digital experiences.</em></h2>
          <p>
            A technology enthusiast interested in software development,
            artificial intelligence, and innovative solutions.
          </p>
        </div>

        <div className="ref-about-grid">
          <div className="ref-about-copy">
            <h3>
              Learning. Building. Improving.
            </h3>
            <p>
              I am pursuing a Bachelor of Science in Information
              Technology (B.Sc. IT) from Ramanand Arya D.A.V. College.
              I enjoy learning new technologies and applying my
              knowledge through practical projects.
            </p>
          </div>

          <div className="ref-education-card">
            <span>EDUCATION</span>
            <h3>B.Sc. Information Technology</h3>
            <p>Ramanand Arya D.A.V. College</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="ref-section" id="skills">
        <div className="ref-section-heading">
          <span>MY EXPERTISE</span>
          <h2>Skills & <em>Technologies</em></h2>
          <p>
            Tools and technologies I use while learning and developing
            applications.
          </p>
        </div>

        <div className="ref-skills-grid">
          {skills.map((skill) => (
            <div className="ref-skill" key={skill}>
              <Code2 size={18} />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>
      {/* FEATURED PROJECTS */}
<section className="ref-section" id="projects">

  <div className="ref-section-heading">
    <span>MY WORK / PORTFOLIO</span>

    <h2>
      Featured <em>Projects</em>
    </h2>

    <p>
      Explore some of my projects where I combine
      software development, artificial intelligence,
      and creative problem-solving.
    </p>
  </div>

  <div className="ref-project-grid">

    {projects.map((project) => (
      <article
        className="ref-project-card"
        key={project.number}
      >

        {/* PROJECT IMAGE */}
        <div className="ref-home-project-image">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <div className="ref-home-image-overlay">
            {project.icon}
            <span>{project.category}</span>
          </div>
        </div>

        {/* PROJECT DETAILS */}
        <div className="ref-home-project-content">

          <div className="ref-project-top">
            <span>{project.number}</span>
            <span className="ref-project-icon">
              {project.icon}
            </span>
          </div>

          <span className="ref-project-category">
            {project.category}
          </span>

          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <div className="ref-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

          {/* PROJECT LINKS */}
          <div className="ref-home-project-actions">

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="ref-home-project-btn"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ref-home-project-btn secondary"
              >
                <Github size={15} />
                View Code
              </a>
            )}

          </div>

        </div>
      </article>
    ))}

  </div>

  <div className="ref-view-all">
    <Link
      to="/projects"
      className="ref-button ref-secondary"
    >
      View All Projects
      <ArrowRight size={17} />
    </Link>
  </div>

</section>

      {/* ACHIEVEMENTS AND CERTIFICATES */}
      <section className="ref-section" id="highlights">
        <div className="ref-section-heading">
          <span>MY JOURNEY</span>
          <h2>Achievements & <em>Learning</em></h2>
        </div>

        <div className="ref-highlight-grid">
          <Link to="/achievements" className="ref-highlight-card">
            <Sparkles size={26} />
            <h3>Achievements</h3>
            <p>Explore my academic milestones and project experiences.</p>
            <span>Explore achievements <ArrowUpRight size={16} /></span>
          </Link>

          <Link to="/certificates" className="ref-highlight-card">
            <Code2 size={26} />
            <h3>Certificates</h3>
            <p>Explore my certifications and technical learning journey.</p>
            <span>Explore certificates <ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section className="ref-contact-section" id="contact">
        <div className="ref-contact-panel">
          <div>
            <span>LET'S CONNECT</span>
            <h2>
              Ready to build something <em>great?</em>
            </h2>
            <p>
              Have an idea, project, or opportunity? I'd love to
              connect and explore how we can work together.
            </p>
          </div>

          <div className="ref-contact-action">
            <a
              href="mailto:your-email@example.com"
              className="ref-button ref-primary"
            >
              Get in Touch <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>


    </main>
  );
}

export default Home;

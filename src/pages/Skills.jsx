
import {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Wrench,
  Palette,
  Sparkles
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Building modern user interfaces",
    icon: Globe,
    color: "blue",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Responsive Design",
      "Tailwind CSS"
    ]
  },
  {
    title: "Backend Development",
    subtitle: "Building application logic and APIs",
    icon: Code2,
    color: "purple",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs"
    ]
  },
  {
    title: "AI & Machine Learning",
    subtitle: "Exploring intelligent applications",
    icon: BrainCircuit,
    color: "pink",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Gemini API",
      "AI Integration",
      "Prediction Systems"
    ]
  },
  {
    title: "Database Management",
    subtitle: "Managing and organizing data",
    icon: Database,
    color: "green",
    skills: [
      "SQLite",
      "SQL",
      "Database Design"
    ]
  },
  {
    title: "Tools & Technologies",
    subtitle: "Development and collaboration tools",
    icon: Wrench,
    color: "orange",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "npm"
    ]
  },
  {
    title: "Design & Creative",
    subtitle: "Creating engaging digital experiences",
    icon: Palette,
    color: "cyan",
    skills: [
      "UI Design",
      "UX Principles",
      "CSS Animations",
      "Responsive UI",
      "Web Design"
    ]
  }
];

export default function Skills() {
  return (
    <section className="inner-page skills-page">

      <div className="page-heading skills-heading">
        <span className="section-label">
          WHAT I WORK WITH / MY EXPERTISE
        </span>

        <h1>
          My <em>Skills</em>
        </h1>

        <p>
          Technologies, tools and creative skills I use
          to build modern digital experiences.
        </p>
      </div>

      <div className="skills-intro">
        <div className="skills-intro-icon">
          <Sparkles size={25} />
        </div>

        <div>
          <h3>Learning. Building. Improving.</h3>
          <p>
            I continuously explore new technologies and
            strengthen my development skills through
            practical projects and experimentation.
          </p>
        </div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <article
              className={`skill-card skill-${group.color}`}
              key={group.title}
              style={{ "--card-index": index }}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                <span className="skill-card-number">
                  0{index + 1}
                </span>
              </div>

              <h2>{group.title}</h2>
              <p className="skill-subtitle">
                {group.subtitle}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="skill-card-footer">
                <span>TECHNOLOGY STACK</span>
                <Sparkles size={15} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="skills-bottom">
        <span className="section-label">
          ALWAYS GROWING
        </span>
        <h2>
          My journey of learning
          <em> never stops.</em>
        </h2>
        <p>
          Every project is an opportunity to learn something
          new, solve problems and become a better developer.
        </p>
      </div>

    </section>
  );
}


import {
  GraduationCap,
  School,
  BookOpen,
  CalendarDays,
  ArrowDown,
  Sparkles,
  Award,
  MapPin
} from "lucide-react";

const education = [
  {
    number: "01",
    level: "SECONDARY EDUCATION",
    title: "SSC / 10th Standard",
    institution: "Shree DhurbaTara Public Secondary School",
    year: "2011 – 2022",
    description:
      "My educational foundation, where I developed curiosity, discipline and essential academic knowledge.",
    icon: School,
    color: "school",
    status: "Completed"
  },
  {
    number: "02",
    level: "HIGHER SECONDARY",
    title: "HSC / 12th Standard",
    institution: "Little Buddha Academy",
    year: "2022 – 2024",
    description:
      "A stage of academic growth where I explored new subjects and prepared for higher education.",
    icon: BookOpen,
    color: "junior",
    status: "Completed"
  },
  {
    number: "03",
    level: "UNDERGRADUATE",
    title: "B.Sc. Information Technology",
    institution: "Ramanand Arya D.A.V. College",
    year: "2024 – 2027",
    description:
      "Developing my knowledge in programming, web technologies, databases and artificial intelligence through academic learning and practical projects.",
    icon: GraduationCap,
    color: "college",
    status: "Final Year"
  }
];

export default function Education() {
  return (
    <section className="inner-page education-modern">

      <div className="edu-hero">
        <div className="edu-hero-glow"></div>

        <span className="section-label">
          MY JOURNEY / EDUCATION
        </span>

        <div className="edu-hero-icon">
          <GraduationCap size={38} />
        </div>

        <h1>
          The Journey of <em>Learning.</em>
        </h1>

        <p>
          Every milestone has shaped my knowledge,
          strengthened my skills and brought me closer
          to my goals.
        </p>

        <div className="edu-hero-bottom">
          <span><Sparkles size={15}/> LEARN</span>
          <span><ArrowDown size={15}/></span>
          <span><BookOpen size={15}/> GROW</span>
          <span><ArrowDown size={15}/></span>
          <span><Award size={15}/> ACHIEVE</span>
        </div>
      </div>

      <div className="edu-section-heading">
        <div>
          <span className="section-label">
            01 — 03 / ACADEMIC MILESTONES
          </span>
          <h2>My Academic <em>Journey</em></h2>
        </div>

        <span className="edu-total">
          03 STAGES
        </span>
      </div>

      <div className="edu-journey">

        <div className="edu-journey-line"></div>

        {education.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              className={`edu-card ${item.color}`}
              key={item.number}
              style={{ "--edu-index": index }}
            >

              <div className="edu-card-number">
                {item.number}
              </div>

              <div className="edu-card-icon">
                <Icon size={29}/>
              </div>

              <div className="edu-card-content">

                <div className="edu-card-top">
                  <span className="edu-level">
                    {item.level}
                  </span>
                  <span className="edu-status">
                    {item.status}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <h4>{item.institution}</h4>

                <div className="edu-year">
                  <CalendarDays size={17}/>
                  <span>{item.year}</span>
                </div>

                <p>{item.description}</p>

                <div className="edu-card-bottom">
                  <span>ACADEMIC MILESTONE</span>
                  <Sparkles size={17}/>
                </div>

              </div>
            </article>
          );
        })}

      </div>

      <div className="edu-quote">
        <div className="edu-quote-icon">
          <GraduationCap size={30}/>
        </div>

        <span className="section-label">
          BEYOND THE CLASSROOM
        </span>

        <h2>
          Education gives me knowledge.
          <em> Curiosity takes me further.</em>
        </h2>

        <p>
          I believe learning never ends. I continue to
          explore technologies, build projects and
          improve my skills with every experience.
        </p>
      </div>

    </section>
  );
}

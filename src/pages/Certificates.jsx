
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: " Basic Python Programming Certificate",
    issuer: "SITH Computer Institute",
    date: "september 2025",
    image: "/images/python.png",
    link: ""
  },
  {
    title: "AI / Machine Learning Research Paper Certificate",
    issuer: "Galaxy Link",
    date: "November - April 2025-2026",
    image: "/images/ml.png",
    link: ""
  },
  
];

export default function Certificates() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <span className="section-label">MY LEARNING / CREDENTIALS</span>
        <h1>My <em>Certificates</em></h1>
        <p>Courses, certifications and technical
          skills I have developed.</p>
      </div>

      <div className="certificate-grid">
        {certificates.map((cert, index) => (
          <article className="certificate-card" key={index}>
            <div className="certificate-preview">
                  <img
                    src={cert.image}
                    alt={cert.title}
                  />
             </div>

            <div className="certificate-info">
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <span>{cert.date}</span>

              {cert.link && (
                <a href={cert.link}
                  target="_blank"
                  rel="noreferrer">
                  Verify Certificate <ExternalLink size={14}/>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

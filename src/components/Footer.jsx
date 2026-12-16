
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  ArrowUp
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Harish<span>.</span>
          </Link>

          <p>
            Building meaningful digital experiences
            through technology, creativity and innovation.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/contact">Contact</Link>
        </div>

        
<div className="footer-social">
  <h3>Connect with Me</h3>
  <a
    href="https://github.com/singhsaudharish"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    title="GitHub"
  >
    <Github size={20} />
  </a>

  <a
    href="https://www.linkedin.com/in/harishsingh-saud"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    title="LinkedIn"
  >
    <Linkedin size={20} />
  </a>

  <a
    href="https://www.instagram.com/singhsaudharish"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    title="Instagram"
  >
    <Instagram size={20} />
  </a>

  <a
    href="https://www.facebook.com/harishsingh.saud.397"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    title="Facebook"
  >
    <Facebook size={20} />
  </a>
  
</div>


      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Harish Singh Saud.
          All rights reserved.
        </p>

        <button
          className="footer-back-top"
          onClick={() => window.scrollTo({
            top: 0,
            behavior: "smooth"
          })}
          aria-label="Back to top"
        >
          Back to Top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}

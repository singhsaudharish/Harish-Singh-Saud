
import { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  MessageCircle,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";

const EMAIL = "singhsaudharish00@gmail.com";
const GITHUB = "https://github.com/singhsaudharish";
const LINKEDIN = "https://linkedin.com/in/harishsingh-saud";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailSubject = encodeURIComponent(form.subject);
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="section-label">GET IN TOUCH</span>

        <h1>
          Let's Start a <em>Conversation.</em>
        </h1>

        <p>
          Have a project idea, collaboration opportunity, or just want to
          connect? I'd love to hear from you. Feel free to send me a message.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-details">
          <div className="contact-heading">
            <span className="section-label">CONTACT INFORMATION</span>
            <h2>Let's connect</h2>
            <p>
              I'm always open to discussing new projects, creative ideas,
              and opportunities.
            </p>
          </div>

          <a className="contact-info-card" href={`mailto:${EMAIL}`}>
            <div className="contact-info-icon">
              <Mail size={21} />
            </div>
            <div>
              <span>Email me</span>
              <h3>{EMAIL}</h3>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <a
            className="contact-info-card"
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-info-icon">
              <Github size={21} />
            </div>
            <div>
              <span>GitHub</span>
              <h3>Explore my projects</h3>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <a
            className="contact-info-card"
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-info-icon">
              <Linkedin size={21} />
            </div>
            <div>
              <span>LinkedIn</span>
              <h3>Connect professionally</h3>
            </div>
            <ArrowUpRight size={18} />
          </a>

          <div className="contact-location">
            <MapPin size={18} />
            <span>India</span>
          </div>

          <div className="contact-note">
            <MessageCircle size={20} />
            <p>
              Have something interesting in mind? Let's turn your idea into
              something meaningful.
            </p>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span className="section-label">SEND A MESSAGE</span>
            <h2>Tell me about your idea.</h2>
            <p>Fill in the details below to get in touch.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>

            {submitted && (
              <p className="contact-success">
                <CheckCircle size={17} />
                Your email app should open with your message ready to send.
              </p>
            )}

            <p className="contact-form-footnote">
              This form opens your default email application. It does not send
              messages directly from the website.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;

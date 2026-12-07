import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`${label} copied to clipboard`);
    } catch {
      onNotify(`Please copy manually: ${value}`);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      onNotify("Please fill in all fields before sending.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      onNotify("Please enter a valid email address.");
      return;
    }

    const bodyText = `Hi Venu,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoHref =
      `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    onNotify("Opening your email client with the composed message.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-eyebrow">05 / GET IN TOUCH</span>
          <h2 className="section-title">Let’s Connect</h2>
          <p className="section-subtitle">
            Interested in discussing entry-level Software Developer or Frontend/React opportunities?
            Reach out directly or send a message below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards reveal">
            <div className="contact-card">
              <div>
                <span className="meta-label">Email</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-value">
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => handleCopy(PROFILE.email, "Email")}
              >
                Copy
              </button>
            </div>

            <div className="contact-card">
              <div>
                <span className="meta-label">Phone</span>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="contact-value">
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => handleCopy(PROFILE.phone, "Phone number")}
              >
                Copy
              </button>
            </div>

            <div className="contact-card">
              <div>
                <span className="meta-label">Location</span>
                <span className="contact-value">{PROFILE.location}, India</span>
              </div>
              <span className="tag tag-cyan">Open to Relocate</span>
            </div>

            <div className="contact-links-row">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                LinkedIn Profile
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          <form className="glass-card contact-form reveal" onSubmit={handleSubmit} noValidate>
            <h3>Send a Message</h3>
            <div className="form-group">
              <label htmlFor="sender-name">Your Name</label>
              <input
                type="text"
                id="sender-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Hiring Manager"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="sender-email">Your Email</label>
              <input
                type="email"
                id="sender-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="sender-subject">Subject</label>
              <input
                type="text"
                id="sender-subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="sender-message">Message</label>
              <textarea
                id="sender-message"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role or project..."
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Compose Email Message
            </button>
            <p className="form-note">
              Opens your default email client pre-addressed to{" "}
              <span className="mono">{PROFILE.email}</span>.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

function buildEmailUrls({ name, email, subject, message }) {
  const cleanSubject = subject || "Portfolio Inquiry";
  const bodyText = `Hi Venu,\n\n${message}\n\nBest regards,\n${name}${email ? `\n(${email})` : ""}`;

  const mailtoUrl =
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}` +
    `&body=${encodeURIComponent(bodyText)}`;

  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}` +
    `&su=${encodeURIComponent(cleanSubject)}` +
    `&body=${encodeURIComponent(bodyText)}`;

  return { mailtoUrl, gmailUrl };
}

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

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
    if (status?.type === "error") setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      const msg = "Please fill in all fields before sending.";
      setStatus({ type: "error", message: msg });
      onNotify(msg);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = "Please enter a valid email address.";
      setStatus({ type: "error", message: msg });
      onNotify(msg);
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[Portfolio] ${subject}`,
          message,
          _template: "table"
        })
      });

      const data = await response.json().catch(() => ({}));
      const succeeded = response.ok && (data.success === true || data.success === "true");

      if (!succeeded) {
        throw new Error(data.message || "Email service returned an unconfirmed response.");
      }

      setStatus({
        type: "success",
        message: `Email sent successfully to ${PROFILE.email}! Thank you for reaching out, ${name}.`
      });
      onNotify("Email sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "fallback",
        message:
          "Direct delivery could not complete right now. Click below to send this exact message directly via Gmail or your email app:",
        urls: buildEmailUrls({ name, email, subject, message })
      });
      onNotify("Use Gmail or Email App below to send directly");
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-eyebrow">05 / GET IN TOUCH</span>
          <h2 className="section-title">Let’s Connect</h2>
          <p className="section-subtitle">
            Interested in discussing entry-level Software Developer or Frontend/React opportunities?
            Send an email directly through the form or reach out using the options below.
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
              <div className="contact-card-actions">
                <a
                  href={quickGmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline"
                >
                  Gmail
                </a>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => handleCopy(PROFILE.email, "Email")}
                >
                  Copy
                </button>
              </div>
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
                required
              />
            </div>

            {status && (
              <div className={`form-status form-status-${status.type}`} role="status">
                <p>{status.message}</p>
                {status.urls && (
                  <div className="form-fallback-actions">
                    <a
                      href={status.urls.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      Send via Gmail
                    </a>
                    <a href={status.urls.mailtoUrl} className="btn btn-sm btn-secondary">
                      Open Email App
                    </a>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Email..." : "Send Email"}
            </button>
            <p className="form-note">
              Delivers directly to <span className="mono">{PROFILE.email}</span> (with Gmail &amp;
              email app fallback).
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

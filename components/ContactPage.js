"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

const contactMethods = [
  {
    icon: "phone",
    title: "Call Us",
    value: "+20 123 456 7890",
    detail: "Mon – Fri, 9AM – 6PM",
    href: "tel:+201234567890",
  },
  {
    icon: "mail",
    title: "Email Us",
    value: "support@creatorgear.com",
    detail: "We reply within 24 hours",
    href: "mailto:support@creatorgear.com",
  },
  {
    icon: "pin",
    title: "Our Location",
    value: "123 Tech Street, Cairo, Egypt",
    detail: "Visit us anytime",
    href: "https://maps.google.com/?q=123+Tech+Street+Cairo+Egypt",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [feedback, setFeedback] = useState("");

  function updateField(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    if (feedback) {
      setFeedback("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = `[CreatorGear Contact] ${form.subject}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:support@creatorgear.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setFeedback("Your email app should open with your message ready to send.");
    window.location.href = mailto;
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <div className="contact-breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <strong className="breadcrumb-current">Contact</strong>
          </div>

          <h1>
            Contact <span>Us</span>
          </h1>

          <p>
            We’d love to hear from you. Whether you have a question,
            <br className="desktop-break" /> feedback, or need support — we’re here to help!
          </p>
          <i />
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-methods">
          {contactMethods.map((method) => (
            <a
              className="contact-method-card"
              href={method.href}
              key={method.title}
              target={method.title === "Our Location" ? "_blank" : undefined}
              rel={method.title === "Our Location" ? "noopener noreferrer" : undefined}
            >
              <span className="contact-method-icon" aria-hidden="true">
                <Icon name={method.icon} size={25} />
              </span>

              <span className="contact-method-copy">
                <strong>{method.title}</strong>
                <b>{method.value}</b>
                <small>{method.detail}</small>
              </span>
            </a>
          ))}
        </div>

        <div className="contact-main-grid">
          <section className="contact-promo-card">
            <div className="contact-promo-copy">
              <h2>
                Get in Touch
                <br />
                <span>with Us</span>
              </h2>
              <i />

              <p>
                Our team is ready to answer your questions and help you find the perfect gear.
              </p>

              <div className="contact-benefits">
                <div>
                  <b><Icon name="headphones" size={22} /></b>
                  <span>Fast<br />Support</span>
                </div>
                <div>
                  <b><Icon name="shield" size={22} /></b>
                  <span>Trusted<br />Store</span>
                </div>
                <div>
                  <b><Icon name="star" size={22} /></b>
                  <span>Expert<br />Advice</span>
                </div>
              </div>
            </div>

            <img
              src="/images/file_00000000e66881f4b3ec010b8049baae.png"
              alt="Studio microphone for content creators"
            />
          </section>

          <section className="contact-form-card">
            <div className="contact-form-heading">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we’ll get back to you soon.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-fields-row">
                <label className="contact-field">
                  <span aria-hidden="true"><Icon name="user" size={17} /></span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your Name *"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="contact-field">
                  <span aria-hidden="true"><Icon name="mail" size={17} /></span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="Your Email *"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label className="contact-field">
                <span aria-hidden="true"><Icon name="tag" size={17} /></span>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={updateField}
                  required
                >
                  <option value="" disabled>Choose a Subject *</option>
                  <option value="Product question">Product question</option>
                  <option value="Order and payment">Order and payment</option>
                  <option value="Shipping and delivery">Shipping and delivery</option>
                  <option value="Returns and refunds">Returns and refunds</option>
                  <option value="Other inquiry">Other inquiry</option>
                </select>
              </label>

              <label className="contact-field contact-message-field">
                <span aria-hidden="true"><Icon name="mail" size={17} /></span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Your Message *"
                  rows="5"
                  required
                />
              </label>

              <button className="contact-submit-button" type="submit">
                <Icon name="send" size={17} /> Send Message
              </button>

              {feedback && (
                <p className="contact-feedback" role="status">
                  {feedback}
                </p>
              )}
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}
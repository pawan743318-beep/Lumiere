import { Clock3, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { useState } from "react";
import Layout from "../components/Layout";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      <main className="page contact-page">
        <section className="contact-hero">
          <div className="container">
            <span className="eyebrow light">05 — CONTACT</span>
            <h1>
              Let's make your
              <br />
              <em>stay effortless.</em>
            </h1>
            <p>
              Whether you're planning a weekend in Kolkata or simply have a
              question, our team is here.
            </p>
          </div>
        </section>
        <section className="container contact-grid section">
          <div className="contact-details">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>We're listening.</h2>
            <p>
              Reach out directly or send us a note using the form. We usually
              respond within a few hours.
            </p>
            <div className="contact-item">
              <MapPin />
              <div>
                <b>Visit us</b>
                <span>
                  14 Park Avenue
                  <br />
                  Kolkata, India
                </span>
              </div>
            </div>
            <div className="contact-item">
              <Phone />
              <div>
                <b>Call us</b>
                <span>
                  +91 33 4000 8800
                  <br />
                  24 hours
                </span>
              </div>
            </div>
            <div className="contact-item">
              <Mail />
              <div>
                <b>Email</b>
                <span>stay@lumierehotel.com</span>
              </div>
            </div>
            <div className="contact-item">
              <Clock3 />
              <div>
                <b>Concierge</b>
                <span>Available around the clock</span>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            {sent ? (
              <div className="sent">
                <div>
                  <ArrowRight />
                </div>
                <span className="eyebrow">MESSAGE SENT</span>
                <h2>We'll be in touch.</h2>
                <p>
                  Thank you for reaching out to Lumière. Our team will get back
                  to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <span className="eyebrow">SEND A MESSAGE</span>
                <h2>How can we help?</h2>
                <div className="form-grid">
                  <label>
                    Name
                    <input required placeholder="Your name" />
                  </label>
                  <label>
                    Email
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label>
                  Subject
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a subject
                    </option>
                    <option>Planning a stay</option>
                    <option>Special request</option>
                    <option>Dining & experiences</option>
                    <option>General enquiry</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea required placeholder="Tell us a little more..." />
                </label>
                <button className="btn dark-btn">
                  Send message <ArrowRight />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
}

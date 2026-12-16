import { ArrowUpRight, Mail, MapPin, Phone, Star } from "lucide-react";
import "./Enquiry.css";

function Enquiry() {
  return (
    <section className="enquiry-section" id="enquiry">
      <div className="enquiry-container">
        <div className="enquiry-content">
          <p className="enquiry-tagline">CONTACT US</p>
          <h1>Let’s discuss your packaging needs</h1>
          <p className="enquiry-intro">
            Looking for reliable wrapping machine solutions? Send us your enquiry
            and our team will be happy to assist.
          </p>

          <div className="contact-details">
            <h2>Intero Pactec India Pvt. Ltd.</h2>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon"><Mail size={18} aria-hidden="true" /></span>
                <div>
                  <span className="contact-info-label">Email us</span>
                  <a href="mailto:sales@interopactec.com">sales@interopactec.com</a>
                  <a href="mailto:interopactec@gmail.com">interopactec@gmail.com</a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon"><Phone size={18} aria-hidden="true" /></span>
                <div>
                  <span className="contact-info-label">Call us</span>
                  <a href="tel:+919361877345">+91 93618 77345</a>
                  <a href="tel:+919843232104">+91 98432 32104</a>
                  <a href="tel:+919843177345">+91 98431 77345</a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon"><MapPin size={18} aria-hidden="true" /></span>
                <div>
                  <span className="contact-info-label">Visit our office</span>
                  <p>
                    No. 10, Bharathi Street, Om Sakthi Industrial Nagar,
                    Chinnavedampatti (PO), Coimbatore – 641049, Tamil Nadu, India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <a
            className="google-review-link"
            href="https://maps.app.goo.gl/jb5t9BkpFxKrtqZAA"
            target="_blank"
            rel="noreferrer"
          >
            <span className="google-review-icon">
              <Star size={19} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="google-review-copy">
              <strong>Review Intero Pactec on Google</strong>
              <small>Share your experience with us</small>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <form className="enquiry-form">
          <div className="enquiry-form-heading">
            <span>GET IN TOUCH</span>
            <h2>Send an enquiry</h2>
            <p>Share your contact details and packaging requirements.</p>
          </div>

          <label className="enquiry-field">
            <span>Your name</span>
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label className="enquiry-field">
            <span>Email address</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label className="enquiry-field">
            <span>Phone number</span>
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>
          <label className="enquiry-field">
            <span>Company name <small>(optional)</small></span>
            <input type="text" name="company" autoComplete="organization" />
          </label>
          <label className="enquiry-field">
            <span>Your requirement</span>
            <textarea
              name="requirement"
              placeholder="Tell us about your product and packaging needs"
              rows="4"
              required
            />
          </label>

          <button type="submit">
            Send enquiry <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Enquiry;

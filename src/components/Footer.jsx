
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <p>
            Reliable wrapping machine solutions for
            modern industries. Designed to deliver
            efficient and dependable packaging.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Our Machines</Link>
          <Link to="/customers">Our Customers</Link>
          <Link to="/enquiry">Enquiry</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <div className="footer-contact-item">
            <MapPin />
            <p>
              No. 10, Bharathi Street, Om Sakthi
              Industrial Nagar, Chinnavedampatti (PO),
              Coimbatore – 641049.
            </p>
          </div>

          <div className="footer-contact-item">
            <Mail />
            <div>
              <a href="mailto:sales@interopactec.com">
                sales@interopactec.com
              </a>
              <a href="mailto:interopactec@gmail.com">
                interopactec@gmail.com
              </a>
            </div>
          </div>

          <div className="footer-contact-item">
            <Phone />
            <div>
              <a href="tel:+919361877345">+91 93618 77345</a>
              <a href="tel:+919843232104">+91 98432 32104</a>
              <a href="tel:+919843177345">+91 98431 77345</a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()}
          All Rights Reserved.
        </p>
        <a href="#top">
          Back to Top <ArrowUpRight size={16} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;

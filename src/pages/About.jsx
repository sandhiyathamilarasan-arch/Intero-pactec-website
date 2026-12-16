
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Package,
  Plane,
  Layers,
  ShieldCheck,
  Settings,
  Factory,
  MapPin,
} from "lucide-react";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            INTERO PACTEC · WRAPPING SOLUTIONS
          </span>

          <h1>
            Smarter Wrapping.
            <span> Better Packaging.</span>
          </h1>

          <p>
            Intero Pactec India Pvt. Ltd. offers industrial
            wrapping machine solutions for product packaging,
            pallet protection, luggage security and shrink
            packaging applications.
          </p>

          <Link to="/products" className="about-hero-btn">
            Explore Wrapping Machines
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <img
            src="/images/robotic-pallet-stretch-wrapping.jpeg"
            alt="Robotic pallet stretch wrapping machine"
          />
          <div className="about-image-label">
            <span>INTERO PACTEC</span>
            <strong>Industrial Wrapping Solutions</strong>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-intro">
        <div className="about-section-heading">
          <span>ABOUT OUR WRAPPING SOLUTIONS</span>
          <h2>
            Wrapping Machines
            <br />
            For Different Applications.
          </h2>
        </div>

        <div className="about-intro-text">
          <p>
            Intero Pactec is an industrial packaging solutions
            provider with a range of wrapping machines designed
            for different packaging requirements.
          </p>

          <p>
            Our wrapping machine range includes stretch wrapping,
            luggage wrapping, shrink wrapping and flow wrapping
            solutions. Each category serves a different purpose,
            from protecting pallet loads and baggage to packaging
            individual products.
          </p>

          <Link to="/products" className="about-text-link">
            View Our Machine Range <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* MACHINE CATEGORIES */}
      <section className="about-machines">
        <div className="about-machine-heading">
          <span>OUR PRODUCT RANGE</span>
          <h2>Wrapping Solutions We Offer</h2>
          <p>
            Explore wrapping machine categories for different
            products and packaging applications.
          </p>
        </div>

        <div className="about-machine-grid">

          <article className="about-machine-card">
            <div className="about-machine-icon">
              <Package />
            </div>
            <span>01 / STRETCH WRAPPING</span>
            <h3>Pallet & Box Wrapping</h3>
            <p>
              Stretch wrapping solutions for securing pallet
              loads and boxes with protective wrapping film.
            </p>
          </article>

          <article className="about-machine-card">
            <div className="about-machine-icon">
              <Plane />
            </div>
            <span>02 / LUGGAGE WRAPPING</span>
            <h3>Airport Luggage Wrapping</h3>
            <p>
              Stretch-film wrapping systems designed to help
              protect passenger baggage from damage, tampering
              and weather exposure.
            </p>
          </article>

          <article className="about-machine-card">
            <div className="about-machine-icon">
              <Layers />
            </div>
            <span>03 / SHRINK WRAPPING</span>
            <h3>Shrink Packaging Machines</h3>
            <p>
              Shrink packaging options including shrink chamber,
              shrink tunnel, L-sealer and related machine models.
            </p>
          </article>

          <article className="about-machine-card">
            <div className="about-machine-icon">
              <Settings />
            </div>
            <span>04 / FLOW WRAPPING</span>
            <h3>Flow Wrapping Machines</h3>
            <p>
              Horizontal flow wrapping solutions for products
              such as snacks, bakery items, confectionery and
              other food products.
            </p>
          </article>

          <article className="about-machine-card">
            <div className="about-machine-icon">
              <Factory />
            </div>
            <span>05 / SPECIALISED WRAPPING</span>
            <h3>Reel Wrapping</h3>
            <p>
              Wrapping machine options for reel packaging
              requirements in industrial applications.
            </p>
          </article>

          <article className="about-machine-card about-machine-card-red">
            <div className="about-machine-icon">
              <ShieldCheck />
            </div>
            <span>OUR APPROACH</span>
            <h3>Packaging That Fits Your Product</h3>
            <p>
              We help customers explore suitable wrapping
              machine categories based on their product and
              packaging requirements.
            </p>
          </article>

        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="about-commitment">
        <div className="commitment-content">
          <span>WRAPPING APPLICATIONS</span>

          <h2>
            Designed Around
            <br />
            Packaging Requirements.
          </h2>

          <p className="commitment-description">
            Different products need different wrapping methods.
            Intero Pactec's wrapping machine range addresses
            multiple packaging applications.
          </p>

          <div className="commitment-points">
            <div>
              <ShieldCheck />
              <p>Pallet and box load wrapping</p>
            </div>
            <div>
              <ShieldCheck />
              <p>Passenger luggage protection</p>
            </div>
            <div>
              <ShieldCheck />
              <p>Shrink film product packaging</p>
            </div>
            <div>
              <ShieldCheck />
              <p>Food and beverage flow wrapping</p>
            </div>
          </div>

          <Link to="/products" className="about-hero-btn">
            Discover Our Machines
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="commitment-image">
          <img
            src="/images/robotic-stretch-wrapping.jpeg"
            alt="Robotic stretch wrapping machine with pallet load"
          />
        </div>
      </section>

      {/* LOCATION */}
      <section className="about-location">
        <div className="about-location-content">
          <span>FIND US</span>
          <h2>Visit Intero Pactec</h2>
          <p>
            <MapPin size={20} aria-hidden="true" />
            <span>
              No. 10, Bharathi Street, Om Sakthi Industrial Nagar,
              Chinnavedampatti, Coimbatore – 641049.
            </span>
          </p>
          <a
            className="about-location-link"
            href="https://maps.app.goo.gl/jb5t9BkpFxKrtqZAA"
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <ArrowRight size={17} />
          </a>
        </div>

        <div className="about-location-map">
          <iframe
            title="Intero Pactec location in Coimbatore"
            src="https://maps.google.com/maps?q=No%2010%20Bharathi%20Street%20Om%20Sakthi%20Industrial%20Nagar%20Chinnavedampatti%20Coimbatore%20641049&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <span>YOUR PACKAGING REQUIREMENT STARTS HERE</span>

        <h2>Looking for a Wrapping Machine?</h2>

        <p>
          Tell us about your product and wrapping requirements.
          Connect with Intero Pactec to explore suitable machine
          options.
        </p>

        <Link to="/enquiry">
          Enquire Now <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default About;


import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import "./Home.css";

function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero" id="top">
        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-eyebrow">
              <span></span>
              INDUSTRIAL PACKAGING SOLUTIONS
            </div>

            <h1>
              Advanced
              <br />
              <span>Wrapping Solutions</span>
            </h1>

            <p className="hero-description">
              High-performance, reliable and cost-efficient
              wrapping machines for smarter packaging and
              modern industrial operations.
            </p>

          </div>

          {/* PALLET WRAPPING MACHINE IMAGE */}
          <div className="hero-visual">
            <div className="hero-red-shape"></div>

            <img
              src="/images/bg-pallet.png"
              alt="Pallet wrapping machine inside an industrial warehouse"
              className="hero-machine-image"
            />
          </div>

        </div>

        <div className="hero-bottom-line"></div>
      </section>

      {/* YOUTUBE VIDEO SECTION */}
      <section className="home-video" id="video-section">
        <div className="video-container">

          <div className="video-heading">
            <span className="section-eyebrow">
              <span></span>
              OUR MACHINES IN ACTION
            </span>

            <h2>
              Explore Our
              <span> Wrapping Technology.</span>
            </h2>

            <p>
              Watch Intero Pactec industrial wrapping machines
              and discover our packaging solutions in action.
            </p>
          </div>

          <div className="video-frame">
            <iframe
              src="https://www.youtube.com/embed/videoseries?list=UUYmYeflG-jh99KbJiSS76Zw"
              title="Intero Pactec YouTube Videos"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>

          <a
            href="https://www.youtube.com/channel/UCYmYeflG-jh99KbJiSS76Zw"
            target="_blank"
            rel="noreferrer"
            className="youtube-channel-link"
          >
            Visit Our YouTube Channel
            <ArrowUpRight size={17} />
          </a>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="home-about">
        <div className="about-container">

          <div className="about-label">
            <span className="section-eyebrow">
              <span></span>
              ABOUT INTERO PACTEC
            </span>

            <h2>
              Packaging Solutions
              <span> That Work For You.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              Intero Pactec focuses on industrial packaging
              and wrapping machine solutions. Our approach
              is centred on practical engineering, reliable
              performance and meeting packaging requirements.
            </p>

            <p>
              We aim to support businesses with wrapping
              solutions that help improve packaging operations
              and product handling.
            </p>

            <Link to="/about" className="text-link">
              Know More About Us
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;


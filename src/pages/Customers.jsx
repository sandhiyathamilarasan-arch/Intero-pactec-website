
import React from "react";
import "./Customers.css";

const logos = [
  { name: "Raymond", image: "/images/Raymond-Logo.png" },
  { name: "TVS", image: "/images/TVS-Logo.png" },
  { name: "TRITON", image: "/images/triton_logo.png" },
  { name: "Ramraj", image: "/images/RAMRAJ-Logo.png" },
  { name: "Foxconn", image: "/images/Foxconn-Logo.png" },
];

function Customers() {
  return (
    <section className="customers-section">
      <div className="customers-heading">
        <span>OUR TRUSTED PARTNERS</span>
        <h2>Our Valued Customers</h2>
        <p>
          Building strong relationships through quality,
          reliability and innovation.
        </p>
      </div>

      <div className="logo-marquee">
        <div className="logo-track">
          {logos.map((logo) => (
            <div className="customer-logo" key={logo.name}>
              <img src={logo.image} alt={`${logo.name} logo`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Customers;

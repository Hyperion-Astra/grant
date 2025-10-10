import React from "react";
import "./HeroSection.css";
import heroImage from "../assets/first.webp";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-image">
          <img src={heroImage} alt="Global meeting" />
        </div>

        <div className="hero-content">
          <h1>
            Empowering <br /> Communities <br /> Through{" "}
            <span className="highlight">Global Grants</span>
          </h1>
          <p>
            The Global Economic Relief Grant, in collaboration with IMF, UNICEF,
            and the World Bank, offers diverse funding opportunities with a
            streamlined, low-clearance fee process. We are dedicated to
            fostering sustainable economic growth.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Learn More</button>
            <button className="outline-btn">Apply Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

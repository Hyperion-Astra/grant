import React from "react";
import "./HeroSection.css";
import heroImage from "../assets/first.webp";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Hero Image */}
        <div className="hero-image" data-aos="fade-right" data-aos-duration="1000">
          <img src={heroImage} alt="Global meeting" />
        </div>

        {/* Hero Content */}
        <div className="hero-content" data-aos="fade-left" data-aos-duration="1000">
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
            <Link to="/grants" data-aos="fade-right" data-aos-delay="100">
                <button className="primary-btn">Learn More</button>
            </Link>
            <Link to="/login" data-aos="fade-right" data-aos-delay="100">
            <button className="outline-btn">Apply Now</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

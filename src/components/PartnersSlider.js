import React from "react";
import "./PartnersSlider.css";

import logo1 from "../assets/imf.jfif";
import logo2 from "../assets/unicef.jfif";
import logo3 from "../assets/world-bank.jfif";
import logo4 from "../assets/eu.jfif";
import logo5 from "../assets/adb.jfif";

const PartnersSlider = () => {
  const logos = [logo1, logo2, logo3, logo4, logo5];

  return (
    <section className="partners-slider" data-aos="fade-up">
      <h2 className="partners-title">Our Collaborative Partners</h2>
      <div className="slider">
        <div className="slide-track">
          {logos.concat(logos).map((logo, index) => (
            <div className="slide" key={index}>
              <img src={logo} alt={`Partner ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSlider;

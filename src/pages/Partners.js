import React from "react";
import "./Partners.css";
import PartnersSlider from "../components/PartnersSlider";

const Partners = () => {
  return (
    <div>
      <section className="partners-section">
      <div className="partners-container">
        <div className="partners-header">
          <h2>Our Partners</h2>
        </div>
        <div className="partners-text">
          <p>
            At Global Economic Relief Grant, we collaborate with leading international
            organizations, development agencies, and community-based institutions to
            amplify our reach and impact. Our partnerships with organizations like the IMF,
            World Bank, and UNICEF ensure that our programs remain transparent, efficient,
            and sustainable across every community we serve. <br /><br />
            Through these strategic alliances, we provide funding opportunities,
            educational programs, and empowerment initiatives that drive long-term
            economic growth and stability worldwide.
          </p>
        </div>
      </div>
      <PartnersSlider />
    </section>
    </div>
  );
};

export default Partners;

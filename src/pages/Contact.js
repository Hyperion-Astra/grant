import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import bannerImage from "../assets/grant-page1.webp"; // replace with your image

const Contact = () => {
  return (
    <div>
      <div className="contact-page">
      {/* Banner Section */}
      <section
        className="contact-banner"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="overlay">
          <h2>Contact Us</h2>
          <p>
            Have questions or need assistance? We’re always happy to help.  
            Reach out to our support team through any of the options below.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-cards">
        <div className="contact-card">
          <FaEnvelope className="contact-icon" />
          <h3>Email Us</h3>
          <p className="contact-desc">
            Send us an email for general inquiries, partnership opportunities, or
            feedback.
          </p>
          <p className="contact-info">support@globalreliefgrant.org</p>
        </div>

        <div className="contact-card">
          <FaPhoneAlt className="contact-icon" />
          <h3>Call Us</h3>
          <p className="contact-desc">
            Speak directly with our whatsapp team for fast responses and assistance.
          </p>
          <p className="contact-info">+1 (825) 462-2061</p>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Visit Us</h3>
          <p className="contact-desc">
            Stop by our local office to discuss projects, funding, or collaborations.
          </p>
          <p className="contact-info">1900 Pennsylvania Ave NW, Washington, DC, 20431</p>
        </div>
      </section>
    </div>
    </div>
  );
};

export default Contact;

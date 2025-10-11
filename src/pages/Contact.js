import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import bannerImage from "../assets/grant-page1.webp"; // replace with your image

const Contact = () => {
  return (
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
          <p className="contact-info">support@globalrelief.org</p>
        </div>

        <div className="contact-card">
          <FaPhoneAlt className="contact-icon" />
          <h3>Call Us</h3>
          <p className="contact-desc">
            Speak directly with our team for faster responses and assistance.
          </p>
          <p className="contact-info">+1 (800) 555-0199</p>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon" />
          <h3>Visit Us</h3>
          <p className="contact-desc">
            Stop by our local office to discuss projects, funding, or collaborations.
          </p>
          <p className="contact-info">123 Global Relief Avenue, Lagos, Nigeria</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;

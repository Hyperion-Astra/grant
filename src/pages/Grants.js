import React from "react";
import { useNavigate } from "react-router-dom";
import "./Grants.css";
import grantImg from "../assets/grant-page1.webp";
import img1 from "../assets/grant1.webp";
import img2 from "../assets/grant2.webp";
import img3 from "../assets/grant3.webp";
import img4 from "../assets/grant4.jfif"; // new card images
import img5 from "../assets/grant5.jfif";
import img6 from "../assets/grant6.jfif";

function Grants() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate("/login");
  };

  const grants = [
    {
      title: "Community Development Grants",
      text: "These grants support local initiatives aimed at improving living standards, fostering economic growth, and promoting sustainable development within communities. We focus on projects that empower individuals and create lasting change.",
      image: img1,
    },
    {
      title: "Educational Empowerment Grants",
      text: "Our educational grants provide funding for programs that enhance access to quality education, promote skill development, and support lifelong learning opportunities for individuals of all ages and backgrounds.",
      image: img2,
    },
    {
      title: "Entrepreneurship & Innovation Grants",
      text: "These grants are designed to support innovative startups and small businesses that contribute to economic growth, create jobs, and drive technological advancements. We prioritize projects with a clear social impact.",
      image: img3,
    },
    {
      title: "Healthcare & Wellness Grants",
      text: "Supporting health-focused initiatives to improve community wellbeing, access to medical care, and mental health programs worldwide.",
      image: img4,
    },
    {
      title: "Environmental Sustainability Grants",
      text: "Funding projects that drive sustainable practices, renewable energy adoption, and environmental conservation for a greener future.",
      image: img5,
    },
    {
      title: "Technology & Innovation Grants",
      text: "Encouraging tech-driven solutions that foster innovation, improve infrastructure, and create scalable impact across communities.",
      image: img6,
    },
  ];

  return (
    <div>
      <div className="grants-page">
      {/* Section 1: Text + Image */}
      <section className="grants-section">
        <div className="grants-text">
          <h2>Empowering Change Through Grants</h2>
          <p>
            Our grants are designed to empower individuals, organizations, and communities
            to make a lasting impact. Whether it's education, innovation, or social
            development, our goal is to help you bring your vision to life.
          </p>
        </div>
        <div className="grants-image">
          <img src={grantImg} alt="Grant initiative" />
        </div>
      </section>

      {/* Section 2: Two text blocks */}
      <section className="grants-info">
        <div className="info-box">
          <h3>Who We Support</h3>
          <p>
            We provide funding opportunities to individuals, startups, and NGOs working
            toward sustainable community development and innovation.
          </p>
        </div>
        <div className="info-box">
          <h3>How It Works</h3>
          <p>
            Apply for available grants through our simple application process. Selected
            applicants receive funding, mentorship, and exposure to a network of experts.
          </p>
        </div>
      </section>

      {/* Section 3: Grants Cards (with extra cards) */}
      <section className="grants-grid-section">
        <div className="grants-header">
          <h2>
            Explore Our <span>Grant Opportunities</span>
          </h2>
          <p>
            Our programs are backed by global organizations such as IMF, UNICEF, and the World Bank,
            providing access to funding that creates lasting economic growth and opportunity.
          </p>
        </div>

        <div className="grants-grid">
          {grants.map((grant, index) => (
            <div className="grant-card" key={index}>
              <img src={grant.image} alt={grant.title} />
              <h3>{grant.title}</h3>
              <p>{grant.text}</p>
              <button className="learn-btn" onClick={handleLearnMore}>
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
    </div>
  );
}

export default Grants;

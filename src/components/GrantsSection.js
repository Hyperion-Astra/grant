import React from "react";
import "./GrantsSection.css";
import img1 from "../assets/grant1.webp";
import img2 from "../assets/grant2.webp";
import img3 from "../assets/grant3.webp";

const GrantsSection = () => {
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
  ];

  return (
    <section className="grants-section">
      <div className="grants-header">
        <h2>
          Explore Our Diverse <br />
          <span>Grant Opportunities</span> for Global Economic Relief
        </h2>
        <p>
          At Global Economic Relief Grant, we offer a variety of grant opportunities designed to support
          diverse projects and initiatives worldwide. Our grants are backed by collaborations with leading
          international organizations such as the IMF, UNICEF, and the World Bank.
        </p>
      </div>

      <div className="grants-grid">
        {grants.map((grant, index) => (
          <div className="grant-card" key={index}>
            <img src={grant.image} alt={grant.title} />
            <h3>{grant.title}</h3>
            <p>{grant.text}</p>
            <button className="learn-btn">Learn More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GrantsSection;

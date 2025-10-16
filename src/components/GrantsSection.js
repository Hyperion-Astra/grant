import React from "react";
import "./GrantsSection.css";
import img1 from "../assets/grant1.webp";
import img2 from "../assets/grant2.webp";
import img3 from "../assets/grant3.webp";
import img4 from "../assets/grant4.jfif";
import img5 from "../assets/grant5.jfif";
import img6 from "../assets/grant6.jfif";

const GrantsSection = () => {
  const grants = [
    { title: "Community Development Grants", text: "These grants support local initiatives aimed at improving living standards, fostering economic growth, and promoting sustainable development within communities. We focus on projects that empower individuals and create lasting change.", image: img1 },
    { title: "Educational Empowerment Grants", text: "Our educational grants provide funding for programs that enhance access to quality education, promote skill development, and support lifelong learning opportunities for individuals of all ages and backgrounds.", image: img2 },
    { title: "Entrepreneurship & Innovation Grants", text: "These grants are designed to support innovative startups and small businesses that contribute to economic growth, create jobs, and drive technological advancements. We prioritize projects with a clear social impact.", image: img3 },
    { title: "Healthcare Workforce Grants", text: "Focused on improving health outcomes, these grants fund initiatives that enhance access to medical services, public health campaigns, and community health education programs.", image: img4 },
    { title: "Environmental Sustainability Grants", text: "These grants support projects that protect natural resources, reduce carbon footprint, and foster sustainable practices within communities and industries.", image: img5 },
    { title: "Youth & Leadership Development Grants", text: "Designed to empower young leaders, these grants fund training, mentorship programs, and initiatives that cultivate future change-makers across sectors.", image: img6 },
  ];

  return (
    <section className="grants-section">
      <div className="grants-header">
        <h2>
          Explore Our Diverse <span>Grant Opportunities</span>
        </h2>
        <p>
          At Global Economic Relief Grant, we offer a variety of grant opportunities designed to support
          diverse projects worldwide. Backed by collaborations with IMF, UNICEF, and the World Bank.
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

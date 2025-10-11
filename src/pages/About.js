import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "../components/MissionSection.css";
import missionImg from "../assets/second.webp";

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div style={{ backgroundColor: "#fff" }}>
      {/* FIRST SECTION (Image Left, Text Right) */}
      <section className="mission-section" ref={ref} style={{ background: "#fff" }}>
        <div className="mission-container">
          <div className="mission-image">
            <img src={missionImg} alt="Global Relief Mission" />
          </div>

          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              Global Economic Relief Grant is committed to fostering sustainable
              economic growth by providing accessible financial aid and partnering
              with major international agencies like IMF, UNICEF, and the World Bank.
              Our low fees and transparent processes ensure maximum impact for
              communities worldwide.
            </p>

            <div className="mission-stats">
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={1500} duration={2.5} />}+</h3>
                <p>Funds Disbursed</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={300} duration={2.5} />}+</h3>
                <p>Projects Supported</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={120} duration={2.5} />}+</h3>
                <p>Economic Projects</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={75} duration={2.5} />}+</h3>
                <p>Community Initiatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION (Image Right, Text Left) */}
      <section
        className="mission-section"
        style={{ background: "#fff", paddingTop: "60px" }}
      >
        <div className="mission-container reverse-layout">
          <div className="mission-image">
            <img src={missionImg} alt="Our Vision" />
          </div>

          <div className="mission-content">
            <h2>Our Vision</h2>
            <p>
              We envision a world where economic opportunities are available to all,
              enabling individuals and communities to achieve lasting prosperity.
              Through partnerships, innovation, and transparency, we aim to create
              positive change and sustainable impact.
            </p>

            <div className="mission-stats">
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={100} duration={2.5} />}+</h3>
                <p>Countries Reached</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={2000} duration={2.5} />}+</h3>
                <p>Beneficiaries</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={400} duration={2.5} />}+</h3>
                <p>Partner Projects</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={50} duration={2.5} />}+</h3>
                <p>Collaborating Agencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

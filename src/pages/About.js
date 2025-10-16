import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "../components/MissionSection.css";
import missionImg from "../assets/grant-page2.jpg";

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div>
      <div style={{ backgroundColor: "#fff" }}>
      {/* FIRST SECTION (Mission) */}
      <section className="mission-section" ref={ref} style={{ background: "#fff" }}>
        <div className="mission-container">
          <div className="mission-image">
            <img src={missionImg} alt="Global Relief Mission" />
          </div>

          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              At Global Economic Relief Grant, we are dedicated to empowering communities worldwide by providing
              accessible financial aid and strategic support. Through collaborations with international partners
              such as the IMF, UNICEF, and the World Bank, we strive to foster sustainable economic growth,
              create opportunities for underprivileged populations, and drive projects that leave a lasting
              positive impact.
            </p>

            <div className="mission-stats">
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={15000000} duration={2.5} />}+</h3>
                <p>Funds Disbursed</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={3000} duration={2.5} />}+</h3>
                <p>Projects Supported</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={12500} duration={2.5} />}+</h3>
                <p>Economic Projects</p>
              </div>
              <div className="stat">
                <h3>{inView && <CountUp start={0} end={7500} duration={2.5} />}+</h3>
                <p>Community Initiatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND SECTION (Vision) */}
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
              We envision a world where economic opportunities are accessible to everyone. By leveraging innovation,
              partnerships, and transparent practices, we aim to nurture thriving communities, promote social equity,
              and empower individuals to achieve lasting prosperity. Our commitment is to create measurable change
              that uplifts lives and strengthens local economies globally.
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
                <h3>{inView && <CountUp start={0} end={35} duration={2.5} />}+</h3>
                <p>Collaborating Agencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
};

export default About;

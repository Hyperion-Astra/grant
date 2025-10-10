import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "./MissionSection.css";
import missionImg from "../assets/second.webp"; // replace with your image

const MissionSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3, // triggers when 30% of the section is visible
  });

  return (
    <section className="mission-section" ref={ref}>
      <div className="mission-container">
        <div className="mission-image">
          <img src={missionImg} alt="Global Relief Mission" />
        </div>

        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>
            Global Economic Relief Grant is committed to fostering sustainable economic
            growth by providing accessible financial aid and partnering with major
            international agencies like IMF, UNICEF, and the World Bank. Our low fees and
            transparent processes ensure maximum impact for communities worldwide.
          </p>

          <div className="mission-stats">
            <div className="stat">
              <h3>
                {inView && <CountUp start={0} end={1500} duration={2.5} />}$
              </h3>
              <p>Funds Disbursed</p>
            </div>
            <div className="stat">
              <h3>
                {inView && <CountUp start={0} end={300} duration={2.5} />}$
              </h3>
              <p>Projects Supported</p>
            </div>
            <div className="stat">
              <h3>
                {inView && <CountUp start={0} end={120} duration={2.5} />} projects
              </h3>
              <p>Economic Projects</p>
            </div>
            <div className="stat">
              <h3>
                {inView && <CountUp start={0} end={75} duration={2.5} />} projects
              </h3>
              <p>Community Initiatives</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;

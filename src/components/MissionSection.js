import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import "./MissionSection.css";
import missionImg from "../assets/second.webp";

const MissionSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="mission-section" ref={ref}>
      <div className="mission-container">
        {/* Image */}
        <div
          className="mission-image"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <img src={missionImg} alt="Global Relief Mission" />
        </div>

        {/* Content */}
        <div
          className="mission-content"
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <h2>Our Mission</h2>
          <p>
            Global Economic Relief Grant is committed to fostering sustainable economic
            growth by providing accessible financial aid and partnering with major
            international agencies like IMF, UNICEF, and the World Bank. Our low fees and
            transparent processes ensure maximum impact for communities worldwide.
          </p>

          <div className="mission-stats">
            <div className="stat" data-aos="fade-up" data-aos-delay="100">
              <h3>${inView && <CountUp start={0} end={15000000} duration={2.5} />}</h3>
              <p>Funds Disbursed</p>
            </div>
            <div className="stat" data-aos="fade-up" data-aos-delay="200">
              <h3>{inView && <CountUp start={0} end={3000} duration={2.5} />} +</h3>
              <p>Projects Supported</p>
            </div>
            <div className="stat" data-aos="fade-up" data-aos-delay="300">
              <h3>{inView && <CountUp start={0} end={12500} duration={2.5} />} Projects</h3>
              <p>Economic Projects</p>
            </div>
            <div className="stat" data-aos="fade-up" data-aos-delay="400">
              <h3>{inView && <CountUp start={0} end={7500} duration={2.5} />} Projects</h3>
              <p>Community Initiatives</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;

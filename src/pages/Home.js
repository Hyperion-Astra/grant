// src/pages/Home.js
import React from "react";
import HeroSection from "../components/HeroSection";
import MissionSection from "../components/MissionSection";
import PartnersSlider from "../components/PartnersSlider";
import GrantsSection from "../components/GrantsSection";
import ApplicationProcess from "../components/ApplicationProcess";
import SuccessStories from "../components/SuccessStories";
import FAQSection from "../components/FAQSection";

function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <PartnersSlider />
      <GrantsSection />
      <ApplicationProcess />
      <SuccessStories />
      <FAQSection />
    </div>
  );
}

export default Home;

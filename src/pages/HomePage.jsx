import React from "react";

import HeroSection from "../components/HeroSection";
import OurStory from "../components/OurStory";
import TeamSection from "../components/TeamSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FooterSection from "../components/FooterSection";
import AboutSection from "../components/AboutSection.jsx";
import SubNewsletter from "../components/SubNewsletter"; // <-- Added import

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <OurStory />
      <TeamSection />
      <TestimonialsSection />
      <SubNewsletter />  {/* <-- Added component */}
      <FooterSection />
    </>
  );
};

export default HomePage;

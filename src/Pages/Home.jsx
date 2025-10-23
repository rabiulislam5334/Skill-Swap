import React from "react";
import HeroSection from "../Components/Hero/Hero";
import SkillDetails from "./SkillDetails";
import Logo from "../Components/logo";
import Midcard from "../Components/Midcard";
import Provider from "../Components/Provider";
import HowItWorks from "../Components/HowWorks";

const Home = () => {
  return (
    <div>
      <HeroSection></HeroSection>
      <Logo></Logo>
      <Midcard></Midcard>
      <SkillDetails></SkillDetails>
      <Provider></Provider>
      <HowItWorks></HowItWorks>
    </div>
  );
};

export default Home;

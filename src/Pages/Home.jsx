import React from "react";
import HeroSection from "../Components/Hero/Hero";
import SkillDetails from "./SkillDetails";
import Logo from "../Components/logo";
import Midcard from "../Components/Midcard";

const Home = () => {
  return (
    <div>
      <HeroSection></HeroSection>
      <Logo></Logo>
      <Midcard></Midcard>
      <SkillDetails></SkillDetails>
    </div>
  );
};

export default Home;

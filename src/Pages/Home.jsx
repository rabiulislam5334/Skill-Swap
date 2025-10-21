import React from "react";
import { useApp } from "../Hooks/Hook";
import SkillsCard from "../Components/Cards/SkillsCard";

const Home = () => {
  const { app, loading, error } = useApp();
  console.log(app);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  const appItem = app.slice(0, 12);
  return (
    <div>
      <div className=" w-10/12 md:w-11/12 mx-auto grid grid-cols-1 md:grid-cols-3  my-8  gap-8">
        {appItem.map((skill) => (
          <SkillsCard key={skill.skillId} skill={skill}></SkillsCard>
        ))}
      </div>
    </div>
  );
};

export default Home;

import React, { useEffect } from "react";
import { FaBookmark, FaStar, FaUserFriends } from "react-icons/fa";
import { BsFire } from "react-icons/bs";
import { Link } from "react-router";
import Aos from "aos";

const SkillsCard = ({ skill }) => {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);
  return (
    <>
      <div
        className=" bg-base-100 shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
        data-aos="fade-up"
      >
        {/* Image + Badges */}
        <div className="relative">
          <img
            src={skill.image}
            alt={skill.skillName}
            className="w-full h-56 object-cover hover:scale-105 border-gray-200  transition ease-in-out rounded-t-2xl"
          />

          {/* Trending badge */}
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <BsFire className="text-white" /> Trending
          </div>

          {/* Price badge */}
          <div className="absolute -bottom-5 right-5 bg-orange-500 text-white font-semibold rounded-full w-20 h-20 flex items-center justify-center text-lg shadow-lg border-4 border-white">
            ${skill.price}.00
          </div>
        </div>

        {/* Card body */}
        <div className="px-6 pt-8 pb-6 ">
          <p className="text-gray-500 text-sm flex  items-center gap-3 mb-2">
            <FaStar className="text-orange-400" /> {skill.rating} Rating
            <span className="text-gray-400">|</span>
            <FaBookmark className="text-orange-400" />
            Beginner
            <span className="text-gray-400">|</span>
            <FaUserFriends className="text-orange-400" /> 5K+ Students
          </p>

          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {skill.skillName}
          </h2>

          <p className="text-gray-500 text-sm mb-4">{skill.description}</p>

          <div className="flex  space-x-3 items-center mb-3">
            <img src={skill.providerimg} alt="" className="w-10 h-10" />
            <p className="font-semibold text-gray-800">{skill.providerName}</p>
            <p className="text-sm text-gray-500">{skill.providerEmail}</p>
          </div>

          <Link
            to={`/single_details/${skill.skillId}`}
            className="btn  bg-orange-500 hover:bg-orange-400 rounded-full text-white  w-40"
          >
            View Details →
          </Link>
        </div>
      </div>
    </>
  );
};

export default SkillsCard;

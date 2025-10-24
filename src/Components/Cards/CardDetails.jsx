import React from "react";
import { FaStar, FaUserFriends } from "react-icons/fa";
import { BsFire } from "react-icons/bs";

const SkillsCard = ({ skill }) => {
  return (
    <div className=" bg-base-100 shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Image + Badges */}
      <div className="relative">
        <img
          src={skill.image}
          alt={skill.skillName}
          className="w-full h-56 object-cover rounded-t-2xl"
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
          Beginner
          <span className="text-gray-400">|</span>
          <FaUserFriends className="text-orange-400" /> 5K+ Students
        </p>

        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {skill.skillName}
        </h2>

        <p className="text-gray-500 text-sm mb-4">{skill.description}</p>

        <div className="flex  space-x-3 items-center mb-3">
          <div className="">
            <img
              src={skill.providerimg}
              alt=""
              className="w-10 h-10 object-cover "
            />
          </div>

          <p className="font-semibold text-gray-800">{skill.providerName}</p>
          <p className="text-sm text-gray-500">{skill.providerEmail}</p>
        </div>

        <button className="btn btn-outline rounded-full  w-40">
          View Details →
        </button>
      </div>
      <div className="flex justify-center items-center my-10">
        <Link
          className="btn btn-outline hover:bg-orange-500 hover:text-white"
          to={"/course_details"}
        >
          Show All Course →
        </Link>
      </div>
    </div>
  );
};

export default SkillsCard;

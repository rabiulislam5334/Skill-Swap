import React from "react";
import bgpic from "../../assets/bg1.jpg";
import { Link } from "react-router";

const SingleHeader = () => {
  return (
    <div
      className="hero h-[450px]"
      style={{
        backgroundImage: `url(${bgpic})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md space-y-5">
          <h1 className="mb-5   text-5xl font-bold">
            Explore popular <br />{" "}
            <span className="text-orange-500">Courses</span>{" "}
          </h1>

          <Link to={"/"} className="btn bg-orange-600 text-white">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleHeader;

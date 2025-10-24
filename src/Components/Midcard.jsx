import Aos from "aos";
import React, { useEffect } from "react";
import { BiBorderNone, BiCommand } from "react-icons/bi";
import { CiGrid41 } from "react-icons/ci";

const Midcard = () => {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);
  return (
    <div className="bg-base-200">
      <div className="pt-8">
        <h1 className="text-4xl font-bold text-center">
          skill for grow your <span className="text-orange-500">Career</span>
        </h1>
      </div>
      <div className="w-11/12 flex-wrap p-20 gap-8 flex justify-center items-center mx-auto ">
        <div className="card bg-base-100 w-96 shadow-sm" data-aos="fade-up">
          <figure className="px-10 pt-10">
            <p>
              <BiBorderNone size={60} color="#f97316" />
            </p>
          </figure>
          <div className="card-body items-center border-b-8 border-orange-600 text-center rounded-b-2xl">
            <h2 className="card-title text-2xl">Traditional Skills</h2>
            <p>
              Our Skills have been carefully refined and handed down, ensuring
              every bite carries a piece of history.
            </p>
          </div>
        </div>
        <div className="card bg-base-100 w-96 shadow-sm" data-aos="fade-up">
          <figure className="px-10 pt-10">
            <p>
              <BiCommand size={60} color="#f97316" />
            </p>
          </figure>
          <div className="card-body items-center border-b-8  border-orange-600 text-center rounded-b-2xl">
            <h2 className="card-title text-2xl">Interactive Learning</h2>
            <p>
              Access knowledge curated by <br /> industry professionals..
            </p>
          </div>
        </div>
        <div className="card bg-base-100 w-96 shadow-sm" data-aos="fade-up">
          <figure className="px-10 pt-10">
            <p>
              <CiGrid41 size={60} color="#f97316" />
            </p>
          </figure>
          <div className="card-body items-center border-b-8 border-orange-600 text-center rounded-b-2xl">
            <h2 className="card-title text-2xl">Career Advancement</h2>
            <p>
              Access knowledge curated by <br /> industry professionals..
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Midcard;

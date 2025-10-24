import React, { useEffect } from "react";
import pro1 from "../assets/pro1.webp";
import pro2 from "../assets/pro3.jpg";
import pro3 from "../assets/pro2.jpg";
import pro4 from "../assets/pro4.webp";

import { FaStar } from "react-icons/fa";
import Aos from "aos";

const Provider = () => {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);
  return (
    <div className="w-11/12 space-y-4 mx-auto">
      <h1 className=" text-4xl font-bold text-center">
        {" "}
        <span className="text-orange-500">Top</span> Provider
      </h1>
      <h1 className=" font-semibold text-center">Feedback from OurStudent</h1>
      <div
        className="flex flex-wrap mt-10 gap-4 justify-center  items-center"
        data-aos="fade-up"
      >
        <div className="card bg-base-100 w-96 border-2 border-gray-300 py-3 transition-transform transform hover:scale-105 hover:shadow-xl">
          <figure>
            <img
              src={pro1}
              alt="Shoes"
              className=" rounded-full object-cover w-40 h-40"
            />
          </figure>
          <div className="card-body justify-center items-center">
            <h2 className="card-title">Rakib Khan</h2>
            <p className="flex justify-center items-center gap-4">
              <span>
                <FaStar color="#f97316"> </FaStar>
              </span>{" "}
              <span> 4.90</span>
            </p>
          </div>
        </div>
        <div className="card bg-base-100 w-96 border-2 border-gray-300 py-3 transition-transform transform hover:scale-105 hover:shadow-xl">
          <figure>
            <img
              src={pro2}
              alt="Shoes"
              className=" rounded-full object-cover w-40 h-40"
            />
          </figure>
          <div className="card-body justify-center items-center">
            <h2 className="card-title">Anita Sharma</h2>
            <p className="flex justify-center items-center gap-4">
              <span>
                <FaStar color="#f97316"> </FaStar>
              </span>{" "}
              <span> 4.70</span>
            </p>
          </div>
        </div>
        <div className="card bg-base-100 w-96 border-2 border-gray-300 py-3 transition-transform transform hover:scale-105 hover:shadow-xl">
          <figure>
            <img
              src={pro3}
              alt="Shoes"
              className=" rounded-full object-cover w-40 h-40"
            />
          </figure>
          <div className="card-body justify-center items-center">
            <h2 className="card-title">Michael Brown</h2>
            <p className="flex justify-center items-center gap-4">
              <span>
                <FaStar color="#f97316"> </FaStar>
              </span>{" "}
              <span> 4.60</span>
            </p>
          </div>
        </div>
        <div className="card bg-base-100 w-96 border-2 border-gray-300 py-3 transition-transform transform hover:scale-105 hover:shadow-xl">
          <figure>
            <img
              src={pro4}
              alt="Shoes"
              className=" rounded-full object-cover w-40 h-40"
            />
          </figure>
          <div className="card-body justify-center items-center">
            <h2 className="card-title">Michael Brown</h2>
            <p className="flex justify-center items-center gap-4">
              <span>
                <FaStar color="#f97316"> </FaStar>
              </span>{" "}
              <span> 4.50</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Provider;

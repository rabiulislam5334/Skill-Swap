import React from "react";
import errorimg from "../assets/error-404.png";
// import Navber from "../../Component/Header/Navber";
import { Link } from "react-router";
import Navber from "../Components/Header/Navber";
import Footer from "../Components/Footer/Footer";
// import Footer from "../../Component/Footer/Footer";

const ErrorPage = () => {
  return (
    <>
      <Navber></Navber>
      <div className="mt-20">
        <img src={errorimg} alt="" className="mx-auto" />
        <div className=" space-y-4 mt-8">
          <h1 className="text-5xl font font-bold text-center">
            Oops, page not found!
          </h1>
          <p className="text-center">
            The page you are looking for is not available.
          </p>
        </div>
        <div className=" flex justify-center my-16">
          <Link
            to={"/"}
            className="btn   bg-gradient-to-l  to-[#632EE3] from-[#9F62F2] text-xl text-white"
          >
            Go Back
          </Link>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default ErrorPage;

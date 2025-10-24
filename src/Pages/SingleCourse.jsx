import React, { useState } from "react";
import { useApp } from "../Hooks/Hook";
import { useParams } from "react-router";
import { FaStar, FaUserFriends } from "react-icons/fa";
// import { toast } from "react-toastify";
import ErrorMeassage from "./ErrorMeassage";
import SingleHeader from "../Components/AllCourse/AllCourse";
import toast from "react-hot-toast";

const SingleCourse = () => {
  const { id } = useParams();
  const { app, loading, error } = useApp();
  const courseId = parseInt(id);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  if (loading) return <p className="text-center my-10">Loading...</p>;
  if (error) return <p className="text-center my-10">Error: {error.message}</p>;

  const singleCourse = app.find((p) => p.skillId === courseId);
  if (!singleCourse) return <ErrorMeassage />;

  const {
    description,
    image,
    price,
    providerEmail,
    providerName,
    providerimg,
    rating,
    skillName,
  } = singleCourse;

  // form state

  //  handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //  handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      toast.error("Please fill out all fields!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });

      return;
    }

    toast.success("Booking Successful! 🎉", {
      position: "top-center",
      autoClose: 2000,
      theme: "colored",
    });

    //  clear form
    setFormData({ name: "", email: "" });
  };

  return (
    <div>
      <SingleHeader></SingleHeader>
      <div className="hero my-20 w-11/12 mx-auto bg-base-100 min-h-screen">
        <div>
          <div className="space-y-4 mb-5">
            <h1 className="md:text-6xl text-2xl font-bold">{skillName}</h1>
            <p className="text-gray-500 text-sm flex items-center gap-3 mb-2">
              <FaStar className="text-orange-400" /> {rating} Rating
              <span className="text-gray-400">|</span>
              Beginner
              <span className="text-gray-400">|</span>
              <FaUserFriends className="text-orange-400" /> 5K+ Students
            </p>
          </div>

          <div className="flex flex-col  gap-10 lg:flex-row">
            <img
              src={image}
              alt={skillName}
              className="md:w-200 h- object-cover rounded-lg shadow-2xl"
            />

            <div className="space-y-3 w-full">
              <div className="flex items-center  flex-1 space-x-3">
                <img
                  src={providerimg}
                  alt=""
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h1 className="font-semibold">{providerName}</h1>
                  <h2 className="text-sm text-gray-500">{providerEmail}</h2>
                </div>
              </div>

              <h1 className=" text-2xl md:text-5xl font-bold">
                Price ${price}
              </h1>

              {/* form */}
              <form onSubmit={handleSubmit}>
                <fieldset className="fieldset">
                  <label className="label">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input w-full"
                    placeholder="Your Name"
                    required
                  />

                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input w-full"
                    placeholder="Your Email"
                    required
                  />

                  <button
                    type="submit"
                    className="btn bg-orange-500 text-white mt-4"
                  >
                    Book Now
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
          <div className=" my-20">
            <div>
              <h1 className="text-2xl font-bold">Description:</h1>
              {description}{" "}
              <p>
                Learn the fundamentals and build your skills from scratch with
                step-by-step lessons designed for beginners. This course will
                help you gain practical knowledge through real-world projects
                and hands-on experience. A complete guide to mastering essential
                tools and techniques used by professionals. Improve your
                understanding and take your skills to the next level with
                easy-to-follow lessons. Perfect for students, freelancers, and
                anyone looking to grow their career or personal skills. No prior
                experience required — start learning today and build confidence
                in your chosen field. Get expert insights, valuable tips, and
                practical exercises that make learning fun and effective.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleCourse;

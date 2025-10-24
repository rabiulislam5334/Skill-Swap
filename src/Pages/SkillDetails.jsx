import React, { useState } from "react";
import { useApp } from "../Hooks/Hook";
import SkillsCard from "../Components/Cards/SkillsCard";
import Loader from "../Components/Loader";
import { Link } from "react-router";

const AllCourse = () => {
  const { app, loading, error } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filterLoading, setFilterLoading] = useState(false);
  //   if (!SkillDetails) return <ErrorMeassage />;
  //  Main data loading
  if (loading) return <Loader size={120} color="#f97316" />;
  if (error)
    return <p className="text-center text-red-500">Error: {error.message}</p>;

  //  Get all unique categories
  const categories = ["All", ...new Set(app.map((item) => item.category))];

  //  Handle category change
  const handleCategoryChange = (cat) => {
    setFilterLoading(true);
    setSelectedCategory(cat);

    // simulate fetch delay
    setTimeout(() => {
      setFilterLoading(false);
    }, 600);
  };

  // Filter cards
  const filteredApp =
    selectedCategory === "All"
      ? app.slice(0, 6)
      : app.filter((item) => item.category === selectedCategory);

  return (
    <div className="w-10/12 md:w-11/12 mx-auto my-10">
      {/* ===== Category Buttons ===== */}
      <h1 className="md:text-4xl my-20 font-bold text-center">
        Explore popular <span className=" text-orange-500">Course</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-5 py-2 rounded-full border text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-orange-500 text-white border-orange-500"
                : "text-gray-700 border-gray-300 hover:bg-orange-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ===== Card Section ===== */}
      <div className="relative min-h-[450px] flex justify-center items-center">
        {filterLoading ? (
          //  Show loader when category clicked
          <Loader size={120} color="#f97316" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8  w-full">
            {filteredApp.map((skill) => (
              <SkillsCard key={skill.skillId} skill={skill} />
            ))}
          </div>
        )}
      </div>
      <div className="flex justify-center min-h-[100px] items-center my-10">
        <Link
          className="btn  btn-outline bg-orange-500 hover:bg-orange-400 text-white"
          to={"/course_details"}
        >
          Show All Course →
        </Link>
      </div>
    </div>
  );
};

export default AllCourse;

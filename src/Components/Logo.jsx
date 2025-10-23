import React from "react";
import "../Helping/custom.css"; // নিচের CSS অবশ্যই রাখো

const logos = [
  "https://img.freepik.com/free-vector/abstract-logo-flame-shape_1043-44.jpg?w=740",
  "https://static.vecteezy.com/system/resources/previews/047/282/699/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/557/331/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/282/646/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://img.freepik.com/free-vector/abstract-logo-flame-shape_1043-44.jpg?w=740",
  "https://static.vecteezy.com/system/resources/previews/047/282/699/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/557/331/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/282/646/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://img.freepik.com/free-vector/abstract-logo-flame-shape_1043-44.jpg?w=740",
  "https://static.vecteezy.com/system/resources/previews/047/282/699/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/557/331/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  "https://static.vecteezy.com/system/resources/previews/047/282/646/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
];

const Logo = () => {
  return (
    <div className="w-11/12 mx-auto py-20 overflow-hidden bg-white">
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-8">
        Taken by <span className="text-orange-500">+05M</span> from the world’s
        leading companies
      </h1>

      {/* Continuous marquee animation */}
      <div className="logo-marquee">
        <div className="logo-track">
          {[...logos, ...logos].map((src, i) => (
            <div key={i} className="logo-item">
              <img
                src={src}
                alt={`logo-${i}`}
                className="h-20 w-20 object-contain hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Logo;

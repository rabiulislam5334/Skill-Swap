import Aos from "aos";
import React, { useEffect } from "react";
import { BiSearchAlt2, BiBook, BiRocket } from "react-icons/bi";

const steps = [
  {
    id: 1,
    icon: <BiSearchAlt2 size={50} className="text-orange-500" />,
    title: "Discover Courses",
    desc: "Browse through our curated courses to find what suits your learning needs.",
  },
  {
    id: 2,
    icon: <BiBook size={50} className="text-orange-500" />,
    title: "Enroll & Learn",
    desc: "Enroll in your desired course and start learning at your own pace.",
  },
  {
    id: 3,
    icon: <BiRocket size={50} className="text-orange-500" />,
    title: "Achieve Goals",
    desc: "Complete courses, gain certificates, and advance your career.",
  },
];

export default function HowItWorks() {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);
  return (
    <section className="py-20 mt-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">
          <span className="text-orange-500">How </span>
          It Works
        </h2>
        <p className="text-gray-600 mb-12">
          Learning made simple! Follow these easy steps to start your journey.
        </p>

        <div
          className="grid grid-cols-1  md:grid-cols-3 gap-8"
          data-aos="fade-up"
        >
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center transition-transform transform hover:scale-105 hover:shadow-xl"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

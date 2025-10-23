import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import AOS from "aos";
import "aos/dist/aos.css";

import bg1 from "../../assets/bg1.jpg";
import bg2 from "../../assets/bg6.jpg";
import bg3 from "../../assets/bg7.jpg";
import bg4 from "../../assets/bg8.jpg";

const HeroSection = () => {
  const backgrounds = [bg1, bg2, bg3, bg4];

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: true, // animate only once
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">
      {/* 🔹 Background Swiper */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        speed={1500}
        className="absolute inset-0 w-full h-full z-0"
      >
        {backgrounds.map((bg, i) => (
          <SwiperSlide key={i}>
            <img
              src={bg}
              alt={`Slide ${i}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🔸 Overlay (black tone with slight orange tint) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40 z-10" />

      {/* 🔹 Foreground Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <p
          data-aos="fade-down"
          className="text-orange-400 text-lg font-semibold mb-3 tracking-wide uppercase"
        >
          Tailored Courses
        </p>

        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 text-white drop-shadow-lg"
        >
          Explore to enhance <br /> your professional{" "}
          <span className="text-orange-400 italic">Skills</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="text-gray-200 text-lg max-w-2xl mx-auto mb-10"
        >
          Discover innovative methods to transform your skills and elevate your
          career with our expert-guided courses.
        </p>

        <div data-aos="zoom-in" data-aos-delay="600">
          <button className="inline-block px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white text-lg font-semibold rounded-full shadow-lg transition duration-300">
            Explore our courses →
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

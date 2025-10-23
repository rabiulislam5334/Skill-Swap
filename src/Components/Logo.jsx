import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const LogoSlider = () => {
  const logos = [
    "https://img.freepik.com/free-vector/abstract-logo-flame-shape_1043-44.jpg?semt=ais_hybrid&w=740&q=80",
    "https://static.vecteezy.com/system/resources/previews/047/282/699/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/047/557/331/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/047/282/646/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
  ];

  return (
    <div className="w-11/12 mx-auto py-8">
      <h1 className="text-2xl font-bold text-center mb-6">
        Taken by <span className="text-orange-500">+05M</span> from the world’s
        leading companies
      </h1>

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-10"
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index} className="flex justify-center items-center">
            <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-500">
              <img
                src={logo}
                alt={`Logo ${index + 1}`}
                className="w-32 h-32 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LogoSlider;

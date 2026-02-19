"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useCallback, useState } from "react";
import type { Swiper as SwiperType } from "swiper";

import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

export default function Services() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);
  const router = useRouter();

  const updateNavState = useCallback((swiper: SwiperType) => {
    setIsPrevDisabled(swiper.isBeginning);
    setIsNextDisabled(swiper.isEnd);
  }, []);

  const handlePrev = useCallback(() => {
    if (swiperRef.current && !swiperRef.current.isBeginning) {
      swiperRef.current.slidePrev();
    }
  }, []);

  const handleNext = useCallback(() => {
    if (swiperRef.current && !swiperRef.current.isEnd) {
      swiperRef.current.slideNext();
    }
  }, []);

  const services = [
    {
      id: 1,
      title: "Web Development",
      description:
        "Building fast, responsive, and scalable websites using modern technologies like Next.js, React, and Node.js.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
    },
    {
      id: 2,
      title: "UI/UX Design",
      description:
        "Creating intuitive and visually stunning user interfaces that provide exceptional user experiences.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
        </svg>
      ),
    },
    {
      id: 3,
      title: "Mobile App Development",
      description:
        "Designing and developing cross-platform mobile applications for iOS and Android devices.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
          <line x1="12" y1="18" x2="12.01" y2="18"></line>
        </svg>
      ),
    },
    {
      id: 4,
      title: "SEO Optimization",
      description:
        "Improving your website's visibility on search engines to attract more organic traffic.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-[100px] bg-light" id="services">
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4 mb-6">
          <div className="text-center">
            <span className="text-primary sm:text-left font-bold tracking-wider uppercase mb-2 block text-sm">
              What I Do
            </span>
            <h2 className="font-display text-[3rem] font-extrabold text-dark leading-tight">
              My Services
            </h2>
          </div>

          {/* Custom Arrows */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={handlePrev}
              disabled={isPrevDisabled}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg ${
                isPrevDisabled
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
                  : "bg-primary text-white cursor-pointer hover:scale-110 hover:shadow-primary/30"
              }`}
              aria-label="Previous services"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              disabled={isNextDisabled}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg ${
                isNextDisabled
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
                  : "bg-primary text-white cursor-pointer hover:scale-110 hover:shadow-primary/30"
              }`}
              aria-label="Next services"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            el: ".custom-pagination",
            bulletClass: "custom-bullet",
            bulletActiveClass: "custom-bullet-active",
          }}
          spaceBetween={24}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateNavState(swiper);
          }}
          onSlideChange={(swiper) => updateNavState(swiper)}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            425: {
              slidesPerView: 1.2,
            },
            1024: {
              slidesPerView: 2.2,
            },
            1280: {
              slidesPerView: 3.2,
            },
          }}
        >
          {services.map((service) => (
            <SwiperSlide key={service.id}>
              <div className="group p-[30px] rounded-[30px] border border-[#eee] hover:border-transparent bg-white transition-all duration-300 relative overflow-hidden cursor-default">
                {/* Hover Background Accent */}
                <div className="absolute inset-0 bg-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                <div className="w-[70px] h-[70px] rounded-2xl bg-light group-hover:bg-white flex items-center justify-center text-primary mb-[30px] transition-colors duration-300 shadow-sm">
                  {service.icon}
                </div>

                <h3 className="font-display text-[1.5rem] font-bold text-dark mb-[15px] group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-dim leading-[1.7] text-[1rem]">
                  {service.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination mt-10 flex justify-center"></div>

        <div className="text-center">
          <button
            onClick={() => router.push("/#contact")}
            className="inline-flex items-center gap-2 font-bold hover:bg-white hover:text-primary transition-all duration-300 bg-primary text-white px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] cursor-pointer hover:scale-105 active:scale-95"
          >
            Start Your Project
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

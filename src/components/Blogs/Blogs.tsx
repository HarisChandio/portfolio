"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useCallback, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import blog1 from "@/public/blog/blogHero.png";
import blog2 from "@/public/blog/blog2.png";
import blog3 from "@/public/blog/blog3.png";
import blog4 from "@/public/blog/blog4.jpg";
import blog5 from "@/public/blog/blog5.jpg";

import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Blogs() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isPrevDisabled, setIsPrevDisabled] = useState(true);
  const [isNextDisabled, setIsNextDisabled] = useState(false);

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

  const blogs = [
    {
      slug: "saas-development-services-build-ship-fast",
      link: "/blog/saas-development-services-build-ship-fast",
      title: "SaaS Development Services That Help You Build & Ship Faster",
      category: "SaaS",
      description:
        "Learn how Clentro helps startups build and scale SaaS products quickly without compromising quality.",
      image: blog1.src,
      date: "Oct 12, 2024",
    },
    {
      slug: "ai-development-services-intelligent-applications",
      title: "AI Development Team Building Intelligent Digital Solutions",
      description:
        "Building AI-powered dashboards, automation tools, and intelligent systems that drive smarter decisions.",
      category: "AI",
      image: blog2.src,
      link: "/blog/ai-development-services-intelligent-applications",
      date: "Oct 12, 2024",
    },
    {
      slug: "custom-mobile-app-development",
      title: "Custom Mobile App Development",
      description:
        "Explore how AI Development Services can transform your business with intelligent applications. Learn how Clentro builds innovative AI solutions to drive growth.",
      category: "Mobile",
      image: blog3.src,
      link: "/blog/custom-mobile-app-development",
      date: "Oct 12, 2024",
    },
    {
      slug: "modern-data-platform-architecture",
      title: "Modern Data Platform Architecture",
      category: "Performance",
      description:
        "Learn how a modern data platform architecture solves data quality and integrations, and adopts an API‑first cloud‑native design to deliver AI‑ready insights",
      image: blog4.src,
      link: "/blog/modern-data-platform-architecture",
      date: "Oct 12, 2024",
    },
    {
      slug: "autonomous-ai-agents",
      title: "Autonomous AI Agents",
      category: "Performance",
      description:
        "Explore how AI Development Services can transform your business with intelligent applications. Learn how Clentro builds innovative AI solutions to drive growth.",
      image: blog5.src,
      link: "/blog/autonomous-ai-agents",
      date: "Oct 12, 2024",
    },
  ];

  return (
    <section className="py-[100px] bg-light" id="blogs">
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-4 mb-6">
          <div className="text-center">
            <span className="text-primary sm:text-left font-bold tracking-wider uppercase block">
              Our Blog
            </span>
            <h2 className="font-display text-[3rem] font-extrabold text-dark">
              Latest News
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
              aria-label="Previous blogs"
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
              aria-label="Next blogs"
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
          {blogs.map((blog, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-[20px] overflow-hidden transition-all duration-500 ease-out group flex flex-col h-full animate-fade-in-up">
                <Link href={blog.link || ""}>
                  <div className="relative h-[240px] w-full overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover opacity-85 group-hover:opacity-100 transition-transform duration-500 ease group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-[15px] pb-[30px] px-[20px] flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      <span className="text-xs font-bold uppercase tracking-wide text-white bg-primary px-3 py-1.5 rounded-full">
                        {blog.category}
                      </span>
                      <span className="hidden sm:block text-xs font-bold uppercase tracking-wide text-white bg-primary px-3 py-1.5 rounded-full">
                        {blog.date}
                      </span>
                    </div>
                    <h3 className="font-display text-[1.5rem] font-bold text-dark mb-[8px] leading-[1.3] group-hover:text-primary transition-colors line-clamp-1">
                      {blog.title}
                    </h3>
                    <p className="text-text-dim text-[1rem] leading-[1.6] mb-[25px] flex-1 line-clamp-2">
                      {blog.description}
                    </p>

                    <div className="inline-flex items-center gap-[8px] font-bold text-primary text-[0.95rem] hover:underline mt-auto">
                      Read Article
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination mt-10 flex justify-center"></div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Inknaija",
    category: "CONTENT PLATFORM",
    image: "/projects/1.jpeg",
    description: "Nigeria's home for stories and ideas",
    link: "https://inknaija.com/",
  },
  {
    id: 2,
    title: "Advance Drivers Safety",
    category: "SaaS WEB DEVELOPMENT",
    image: "/projects/2.jpeg",
    description: "Safety training & insights site",
    link: "https://www.advancedriversafety.com/",
  },
  {
    id: 3,
    title: "Cre360 AI",
    category: "E-COMMERCE WEBSITE",
    image: "/projects/3.jpeg",
    description: "Real estate lead capture.",
    link: "https://cre-frontend-skpsm.ondigitalocean.app/",
  },
  {
    id: 4,
    title: "RevvAuto",
    category: "E-COMMERCE WEBSITE",
    image: "/projects/4.jpeg",
    description: "Auto Savings Account for drivers",
    link: "https://revvautos.com/",
  },
];

export default function FeaturedProject() {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="py-[120px] bg-light" id="projects">
      <div className="w-full max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-[60px]">
          <span className="text-primary font-bold tracking-wider uppercase mb-2 block text-sm">
            Portfolio
          </span>
          <h2 className="font-display text-[3rem] font-extrabold text-dark leading-tight">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] transition-all duration-500">
          {displayedProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => window.open(project.link, "_blank")}
              className="relative h-[420px] rounded-[30px] group cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              {/* Image Container with Inverted Corner Mask */}
              <div
                className="absolute inset-0 bg-dark"
                style={{
                  maskImage:
                    "radial-gradient(circle at 100% 100%, transparent 80px, black 81px)",
                  WebkitMaskImage:
                    "radial-gradient(circle at 100% 100%, transparent 80px, black 81px)",
                }}
              >
                {/* Background Image */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity duration-300"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 p-8 pr-[100px] pb-10">
                  <h3 className="font-display text-[2.5rem] font-bold text-white mb-2 leading-[1.1]">
                    {project.title.split(" ").map((word, i) => (
                      <span key={i} className="block">
                        {word}
                      </span>
                    ))}
                  </h3>
                  <span className="text-base font-medium text-gray-300 tracking-wide block mb-1">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Floating Action Button */}
              <div className="absolute bottom-0 right-0 w-[80px] h-[80px] bg-white rounded-tl-[40px] flex items-center justify-center transition-all duration-300 group-hover:bg-primary z-20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-dark group-hover:text-white transition-colors transform group-hover:-translate-y-1 group-hover:translate-x-1"
                >
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {projects.length > 3 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 font-bold text-dark hover:text-primary transition-all duration-300 bg-white px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] cursor-pointer hover:scale-105 active:scale-95"
            >
              {showAll ? "Show Less" : "View All Projects"}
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
                className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

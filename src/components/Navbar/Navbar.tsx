"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "services",
      "projects",
      "blogs",
      "testimonials",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const linkClasses = (sectionId: string, extra: string = "") => {
    const base =
      "hover:underline hover:decoration-primary hover:underline-offset-[5px] hover:text-black";
    const active =
      activeSection === sectionId
        ? " underline decoration-primary underline-offset-[5px] text-black"
        : "";

    return `${extra} ${base} ${active}`.trim();
  };

  const closeMenu = () => setIsOpen(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="flex justify-center py-4 w-full sticky top-0 z-1000 bg-[rgba(246,244,240,0.9)] backdrop-blur-[10px] border-b border-[rgba(0,0,0,0.05)]">
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1200px] px-5 gap-3 lg:gap-0">
        {/* Logo */}
        <div className="flex items-center justify-between w-full lg:w-auto">
          <Link
            href="#home"
            onClick={(e) => handleSmoothScroll(e, "home")}
            className="font-display font-extrabold text-2xl text-[#333] flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="text-primary text-2xl">❖</span>
            Haris.
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden cursor-pointer inline-flex items-center justify-center rounded-md p-2 text-[#333] hover:bg-[rgba(0,0,0,0.04)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[rgba(246,244,240,0.9)]"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="sr-only">Open main menu</span>
            <div className="space-y-1.5">
              <span
                className={`block h-[2px] w-6 bg-current transition-transform duration-200 ${isOpen ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-transform duration-200 ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex list-none gap-8 text-sm font-medium tracking-[0.05em] text-[#555] uppercase">
            <li>
              <Link
                href="#home"
                onClick={(e) => handleSmoothScroll(e, "home")}
                className={linkClasses("home")}
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                href="#about"
                onClick={(e) => handleSmoothScroll(e, "about")}
                className={linkClasses("about")}
              >
                ABOUT US
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                onClick={(e) => handleSmoothScroll(e, "services")}
                className={linkClasses("services")}
              >
                SERVICES
              </Link>
            </li>
            <li>
              <Link
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "projects")}
                className={linkClasses("projects")}
              >
                PROJECT
              </Link>
            </li>
            <li>
              <Link
                href="#testimonials"
                onClick={(e) => handleSmoothScroll(e, "testimonials")}
                className={linkClasses("testimonials")}
              >
                TESTIMONIALS
              </Link>
            </li>
            <li>
              <Link
                href="#blogs"
                onClick={(e) => handleSmoothScroll(e, "blogs")}
                className={linkClasses("blogs")}
              >
                BLOG
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "contact")}
                className={linkClasses("contact")}
              >
                CONTACT
              </Link>
            </li>
          </ul>

          <button className="bg-black cursor-pointer text-white px-6 py-3 text-xs font-bold tracking-[0.05em] rounded transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#333]">
            DOWNLOAD CV
          </button>
        </div>

        {/* Mobile nav */}
        <div
          className={`w-full lg:hidden overflow-hidden transition-[max-height,opacity,transform] duration-500 ease-in-out ${
            isOpen
              ? "max-h-[500px] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col list-none gap-4 text-sm font-medium tracking-[0.05em] text-[#555] uppercase bg-[rgba(246,244,240,0.98)] rounded-xl px-5 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.15)] border border-[rgba(0,0,0,0.04)]">
            <li>
              <Link
                href="#home"
                onClick={(e) => handleSmoothScroll(e, "home")}
                className={linkClasses("home", "block py-1")}
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                href="#about"
                onClick={(e) => handleSmoothScroll(e, "about")}
                className={linkClasses("about", "block py-1")}
              >
                ABOUT US
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                onClick={(e) => handleSmoothScroll(e, "services")}
                className={linkClasses("services", "block py-1")}
              >
                SERVICES
              </Link>
            </li>
            <li>
              <Link
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "projects")}
                className={linkClasses("projects", "block py-1")}
              >
                PROJECT
              </Link>
            </li>
            <li>
              <Link
                href="#blogs"
                onClick={(e) => handleSmoothScroll(e, "blogs")}
                className={linkClasses("blogs", "block py-1")}
              >
                BLOG
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "contact")}
                className={linkClasses("contact", "block py-1")}
              >
                CONTACT
              </Link>
            </li>
            <li className="pt-2">
              <button
                onClick={closeMenu}
                className="w-full bg-black cursor-pointer text-white px-6 py-3 text-xs font-bold tracking-[0.05em] rounded-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#333]"
              >
                DOWNLOAD CV
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

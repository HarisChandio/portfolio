"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { href: "/#home", label: "HOME", sectionId: "home" },
  { href: "/#about", label: "ABOUT US", sectionId: "about" },
  { href: "/#services", label: "SERVICES", sectionId: "services" },
  { href: "/#projects", label: "PROJECT", sectionId: "projects" },
  { href: "/#testimonials", label: "TESTIMONIALS", sectionId: "testimonials" },
  { href: "/#blogs", label: "BLOG", sectionId: "blogs" },
  { href: "/#contact", label: "CONTACT", sectionId: "contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (pathname.startsWith("/blog/")) {
      setActiveSection("blogs");
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const navHeight = 80;

    const updateActiveSection = () => {
      const scrollPos = window.scrollY + navHeight;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      setActiveSection("home");
    };

    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    if (hash && sectionIds.includes(hash as (typeof sectionIds)[number]))
      setActiveSection(hash as (typeof sectionIds)[number]);

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [pathname]);

  return (
    <nav className="flex justify-center py-4 w-full sticky top-0 z-1000 bg-[rgba(246,244,240,0.9)] backdrop-blur-[10px] border-b border-[rgba(0,0,0,0.05)]">
      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1200px] px-5 gap-3 lg:gap-0">
        {/* Logo */}
        <div className="flex items-center justify-between w-full lg:w-auto">
          <Link
            href="/#home"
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
            {NAV_ITEMS.map((item) => (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  className={`transition-colors hover:underline hover:decoration-primary hover:underline-offset-[5px] hover:text-black ${
                    activeSection === item.sectionId
                      ? "text-black underline decoration-primary underline-offset-[5px]"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.open("https://clentro.io/", "_blank")}
            className="bg-black cursor-pointer text-white px-6 py-3 text-xs font-bold tracking-[0.05em] rounded transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#333]"
          >
            MY COMPANY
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
            {NAV_ITEMS.map((item) => (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className={`block py-1 transition-colors hover:underline hover:decoration-primary hover:underline-offset-[5px] hover:text-black ${
                    activeSection === item.sectionId
                      ? "text-black underline decoration-primary underline-offset-[5px]"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <button
                onClick={() => {
                  closeMenu();
                  window.open("https://clentro.io/", "_blank");
                }}
                className="w-full bg-black cursor-pointer text-white px-6 py-3 text-xs font-bold tracking-[0.05em] rounded-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#333]"
              >
                MY COMPANY
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

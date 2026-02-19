"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    projectType: "",
    projectDescription: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const projectTypes = ["SaaS", "Web App", "Mobile", "AI"];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Thank you! We'll respond within 24 hours.",
        });
        setFormData({
          fullName: "",
          email: "",
          company: "",
          projectType: "",
          projectDescription: "",
        });
      } else {
        const error = await response.json().catch(() => null);
        setStatus({
          type: "error",
          message: error?.error || "Failed to submit. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="pb-[50px] pt-[80px] md:pb-[80px] md:pt-[100px]"
      id="contact"
    >
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center mb-[50px] md:mb-[60px]">
          <span className="text-primary font-bold tracking-[0.25em] text-[0.75rem] uppercase mb-3 block">
            Contact
          </span>
          <h2 className="font-display text-[2.25rem] sm:text-[2.5rem] md:text-[3rem] font-extrabold text-text-main leading-tight">
            Let&apos;s build something together
          </h2>
          <p className="mt-4 max-w-[520px] mx-auto text-sm md:text-[0.95rem] text-text-dim">
            Have a project in mind or just want to say hi? Drop a message and
            I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_minmax(0,1.1fr)] gap-4 md:gap-6 lg:gap-8 items-start">
          {/* Left: contact info */}
          <div className="space-y-4">
            <div className="bg-[rgba(255,255,255,0.9)] border border-[rgba(0,0,0,0.05)] rounded-2xl p-6 md:p-7 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
              <h3 className="font-display text-[1.4rem] md:text-[1.6rem] font-semibold text-text-main mb-3">
                Let&apos;s talk about your next idea
              </h3>
              <p className="text-sm md:text-[0.95rem] text-text-dim leading-relaxed">
                I&apos;m currently open to freelance work, collaborations, and
                full-time opportunities. Share a bit about what you&apos;re
                building and how I can help.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col xl:flex-row col-span-2 w-full justify-between items-center gap-3">
                <div className="flex gap-3 p-4 md:p-5 w-full xl:w-fit bg-[rgba(255,255,255,0.9)] rounded-2xl border border-[rgba(0,0,0,0.05)]">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full text-white shrink-0 border border-primary">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[0.75rem] tracking-[0.18em] uppercase text-text-dim mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:hello@haris.dev"
                      className="text-[0.95rem] font-medium text-text-main hover:text-primary transition-colors"
                    >
                      harischandio70@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 p-4 md:p-5 w-full bg-[rgba(255,255,255,0.9)] rounded-2xl border border-[rgba(0,0,0,0.05)]">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full text-primary shrink-0 border border-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[0.75rem] tracking-[0.18em] uppercase text-text-dim mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:+923174647007"
                      className="text-[0.95rem] font-medium text-text-main hover:text-primary transition-colors"
                    >
                      +92 317 464 7007
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 p-4 md:p-5 bg-[rgba(255,255,255,0.9)] rounded-2xl border border-[rgba(0,0,0,0.05)] col-span-2">
                <div className="h-10 w-10 flex items-center justify-center rounded-full text-primary shrink-0 border border-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[0.75rem] tracking-[0.18em] uppercase text-text-dim mb-1">
                    Location
                  </p>
                  <p className="text-[0.95rem] md:text-[1rem] font-medium text-text-main">
                    Remote • Available worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div className="bg-[rgba(255,255,255,0.98)] border border-[rgba(0,0,0,0.05)] rounded-2xl p-6 md:p-7 lg:p-8 shadow-[0_18px_45px_rgba(15,23,42,0.1)]">
            <form
              className="space-y-4 md:space-y-5"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="fullName"
                    className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="h-11 md:h-12 rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-text-dim"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-11 md:h-12 rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-text-dim"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="company"
                  className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                >
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company (optional)"
                  className="h-11 md:h-12 rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-text-dim"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="projectType"
                  className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                >
                  Project Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {projectTypes.map((type, idx) => {
                    const isSelected = formData.projectType === type;
                    return (
                      <label
                        key={type}
                        className={[
                          "h-11 md:h-12 rounded-xl border text-sm md:text-[0.95rem]",
                          "flex items-center justify-center text-center",
                          "transition-colors select-none cursor-pointer",
                          "focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent",
                          isSelected
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-text-main border-[rgba(0,0,0,0.05)] hover:bg-light",
                        ].join(" ")}
                      >
                        <input
                          id={idx === 0 ? "projectType" : undefined}
                          type="radio"
                          name="projectType"
                          value={type}
                          checked={isSelected}
                          onChange={handleChange}
                          required={idx === 0}
                          className="sr-only"
                        />
                        {type}
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="projectDescription"
                  className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                >
                  Project Description
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  required
                  rows={4}
                  placeholder="Tell me about your project, timeline, and budget (if you have one in mind)."
                  className="rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 py-3 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none placeholder:text-text-dim"
                  value={formData.projectDescription}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center bg-black cursor-pointer text-white px-6 md:px-7 py-3 text-xs md:text-[0.8rem] font-bold tracking-[0.18em] rounded-full uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black/80"
                >
                  <Send className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {status.type && (
                  <p
                    className={
                      status.type === "success"
                        ? "text-sm text-green-600"
                        : "text-sm text-red-600"
                    }
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

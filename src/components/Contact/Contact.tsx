import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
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

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_minmax(0,1.1fr)] gap-8 md:gap-10 lg:gap-14 items-start">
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
              <div className="flex flex-col sm:flex-row col-span-2 w-full justify-between items-center gap-3">
                <div className="flex gap-3 p-4 md:p-5 w-full lg:w-fit bg-[rgba(255,255,255,0.9)] rounded-2xl border border-[rgba(0,0,0,0.05)]">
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

                <div className="flex gap-3 p-4 md:p-5 w-full lg:w-fit bg-[rgba(255,255,255,0.9)] rounded-2xl border border-[rgba(0,0,0,0.05)]">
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
              action="mailto:hello@haris.dev"
              method="POST"
              encType="text/plain"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="h-11 md:h-12 rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-text-dim"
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
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="subject"
                  className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project, collaboration, or idea"
                  className="h-11 md:h-12 rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-text-dim"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-[0.8rem] tracking-[0.18em] uppercase text-[#777]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project, timeline, and budget (if you have one in mind)."
                  className="rounded-xl border border-[rgba(0,0,0,0.05)] bg-light px-3.5 py-3 text-sm md:text-[0.95rem] text-text-main outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none placeholder:text-text-dim"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-black cursor-pointer text-white px-6 md:px-7 py-3 text-xs md:text-[0.8rem] font-bold tracking-[0.18em] rounded-full uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black/80"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

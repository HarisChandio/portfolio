import { AsteriskIcon, CheckIcon, WavesIcon } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section
      className="bg-dark text-white sm:px-4 py-[120px] relative -z-100 flex items-center"
      id="about"
    >
      <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center flex-wrap w-full gap-10 md:gap-0">
        <div className="flex-1 min-w-[300px] md:min-w-[350px] sm:pr-[50px]">
          <div className="text-[1.2rem] font-medium tracking-widest opacity-80 mb-2">
            HELLO
          </div>
          <h2 className="font-display text-[3.5rem] font-extrabold mb-8 leading-[1.1] text-white">
            I'M <span className="text-primary">HARIS CHANDIO</span>
          </h2>
          <p className="font-body text-[1.1rem] leading-[1.8] mb-12 text-[#aaa] max-w-[500px]">
            Passionate SaaS Full Stack Developer dedicated to building scalable
            and user-friendly web applications. With expertise in modern
            technologies, I transform complex requirements into efficient and
            visually stunning solutions.
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex items-center pb-2 w-fit px-2 border-b-2 border-primary gap-4">
              <span className="font-display text-[1.5rem] font-bold text-white min-w-[80px] flex justify-center items-center gap-2">
                <CheckIcon className="text-primary size-6 text-center" />
                10+
              </span>
              <span className="text-[1rem] text-[#ccc] font-medium">
                Years Experience
              </span>
            </div>
            <div className="flex items-center pb-2 w-fit px-2 border-b-2 border-primary gap-4">
              <span className="font-display text-[1.5rem] font-bold text-white min-w-[80px] flex justify-center items-center gap-2">
                <CheckIcon className="text-primary size-6 text-center" />
                64+
              </span>
              <span className="text-[1rem] text-[#ccc] font-medium">
                Completed Project
              </span>
            </div>
            <div className="flex items-center pb-2 w-fit px-2 border-b-2 border-primary gap-4">
              <span className="font-display text-[1.5rem] font-bold text-white min-w-[80px] flex justify-center items-center gap-2">
                <CheckIcon className="text-primary size-6 text-center" />
                151+
              </span>
              <span className="text-[1rem] text-[#ccc] font-medium">
                Happy Client
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end relative min-w-full md:min-w-[350px]">
          <div className="relative w-full h-[400px] min-w-full md:min-w-[350px] max-w-full md:max-w-[450px] rounded-[20px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <WavesIcon className="absolute top-0 left-0 size-full text-primary opacity-10 -z-10" />
            <Image
              src="/hero1.png"
              alt="haris chandio profile"
              width={500}
              height={600}
              className="w-full h-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { AsteriskIcon } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-[400px] md:h-[500px] overflow-hidden flex justify-center items-end pb-0"
    >
      <div className="absolute top-[40%] md:top-[35%] lg:top-[25%] left-1/2 -translate-x-1/2 text-center w-full pointer-events-none z-0">
        <div className="font-display font-black leading-[0.85] text-[#111] uppercase text-[2.5rem] xs:text-[3.5rem] md:text-[6rem] tracking-[4px] lg:text-[8rem]">
          FULL STACK
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[90%] md:h-full md:w-auto">
        <AsteriskIcon className="absolute top-[20%] lg:top-[15%] -left-[20%] sm:-left-[15%] md:-left-[50%] text-primary size-full opacity-90 -z-10" />
        <div className="absolute top-0 md:top-10 left-1/2 -translate-x-1/2 md:relative w-[80%] h-full sm:w-auto z-100">
          <Image
            width={500}
            height={500}
            src="/hero1.png"
            alt="hero image"
            className="h-full w-full grayscale-50 object-contain"
          />
        </div>
      </div>

      <div className="absolute top-[52%] lg:top-[48%] left-1/2 -translate-x-1/2 flex justify-center items-baseline font-display font-black leading-[0.85] text-[#111] uppercase text-[2.7rem] xs:text-[3.8rem] sm:text-[5rem] md:text-[7rem] tracking-[4px] lg:text-[9rem]">
        <span className="inline-block sm:hidden relative z-60">DE</span>
        <span className="hidden sm:inline-block relative z-60">DEV</span>
        <span
          className="inline-block sm:hidden relative z-70"
          style={{
            WebkitTextStroke: "#FFFFFF 2.5px",
            color: "transparent",
          }}
        >
          VELOP
        </span>
        <span
          className="hidden sm:inline-block relative z-70"
          style={{
            WebkitTextStroke: "#FFFFFF 2.5px",
            color: "transparent",
          }}
        >
          ELO
        </span>
        <span className="inline-block sm:hidden relative z-60">ER</span>
        <span className="hidden sm:inline-block relative z-60">PER</span>
      </div>
    </section>
  );
}

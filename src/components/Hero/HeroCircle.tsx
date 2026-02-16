export default function HeroCircle() {
  return (
    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-100 w-[80px] h-[80px] flex justify-center items-center">
      <div className="w-full h-full bg-primary rounded-full animate-rotate flex justify-center items-center">
        <svg
          viewBox="0 0 100 100"
          width="100"
          height="100"
          className="w-full h-full"
        >
          <defs>
            <path
              id="circle"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            />
          </defs>
          <text
            fontSize="12"
            fill="white"
            fontWeight="bold"
            letterSpacing="2px"
          >
            <textPath xlinkHref="#circle" className="fill-white">
              SCROLL DOWN • SCROLL DOWN •
            </textPath>
          </text>
        </svg>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="2" width="14" height="20" rx="7" />
          <line x1="12" y1="6" x2="12" y2="10" />
        </svg>
      </div>
    </div>
  );
}

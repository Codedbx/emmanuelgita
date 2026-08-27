interface SectionDividerProps {
  variant?: "wave" | "angle" | "curve";
  flip?: boolean;
  className?: string;
  fillColor?: string;
}

export const SectionDivider = ({
  variant = "wave",
  flip = false,
  className = "",
  fillColor = "currentColor",
}: SectionDividerProps) => {
  const paths = {
    wave: "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
    angle: "M0,160L1440,64L1440,320L0,320Z",
    curve: "M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,213.3C1120,224,1280,224,1360,224L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z",
  };

  return (
    <div className={`absolute left-0 right-0 w-full overflow-hidden leading-none ${flip ? "-scale-y-100 top-0" : "bottom-0"} ${className}`}>
      <svg
        className="relative block w-full h-12 md:h-16"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill={fillColor}
          d={paths[variant]}
        />
      </svg>
    </div>
  );
};

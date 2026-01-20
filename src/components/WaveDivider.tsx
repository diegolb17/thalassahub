interface WaveDividerProps {
  variant?: "dark" | "light";
}

const WaveDivider = ({ variant = "dark" }: WaveDividerProps) => {
  const fillColor = variant === "dark" ? "#D1E2F6" : "#FFFFFF";

  return (
    <div className="relative h-16 -mt-1">
      <svg
        className="absolute bottom-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 30C360 60 720 0 1080 30C1260 45 1380 45 1440 30V60H0V30Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
};

export default WaveDivider;

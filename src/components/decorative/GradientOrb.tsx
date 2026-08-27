import { motion, useReducedMotion } from "framer-motion";

interface GradientOrbProps {
  className?: string;
  color?: "accent" | "primary" | "secondary";
  size?: "sm" | "md" | "lg" | "xl";
  blur?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
}

const sizeMap = {
  sm: "w-32 h-32",
  md: "w-64 h-64",
  lg: "w-96 h-96",
  xl: "w-[500px] h-[500px]",
};

const blurMap = {
  sm: "blur-2xl",
  md: "blur-3xl",
  lg: "blur-[100px]",
  xl: "blur-[150px]",
};

const colorMap = {
  accent: "bg-accent/30",
  primary: "bg-primary/20",
  secondary: "bg-skill-frontend/20",
};

export const GradientOrb = ({
  className = "",
  color = "accent",
  size = "lg",
  blur = "lg",
  animate = true,
}: GradientOrbProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion || !animate) {
    return (
      <div
        className={`absolute rounded-full ${sizeMap[size]} ${blurMap[blur]} ${colorMap[color]} ${className}`}
      />
    );
  }

  return (
    <motion.div
      className={`absolute rounded-full ${sizeMap[size]} ${blurMap[blur]} ${colorMap[color]} ${className}`}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

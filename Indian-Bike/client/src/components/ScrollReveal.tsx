import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up" | "down" | "none";
  intensity?: number;
}

export function ScrollReveal({ 
  children, 
  className = "", 
  delay = 0,
  direction = "up",
  intensity = 50 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "0.8 0.8"] // Start when top enters bottom of viewport, end when it's 20% up
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  // 3D Transforms based on scroll progress
  const opacity = useTransform(smoothProgress, [0, 1], [0, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.85, 1]);
  
  // Directional offsets
  const xOffset = direction === "left" ? intensity : direction === "right" ? -intensity : 0;
  const yOffset = direction === "up" ? intensity : direction === "down" ? -intensity : 0;
  
  const x = useTransform(smoothProgress, [0, 1], [xOffset, 0]);
  const y = useTransform(smoothProgress, [0, 1], [yOffset, 0]);
  
  // 3D Rotation
  const rotateX = useTransform(smoothProgress, [0, 1], [direction === "up" ? 15 : -15, 0]);

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        scale,
        x,
        y,
        rotateX: direction === "none" ? 0 : rotateX,
        perspective: 1000,
        transformStyle: "preserve-3d"
      }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}

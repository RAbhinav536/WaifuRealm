import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  animate?: boolean;
}

export default function GlassCard({ 
  children, 
  className, 
  hover = true,
  animate = true 
}: GlassCardProps) {
  const Component = animate ? motion.div : 'div';
  
  const motionProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  } : {};

  return (
    <Component
      className={cn(
        "glass rounded-xl",
        hover && "hover-scale cursor-pointer",
        className
      )}
      {...motionProps}
    >
      {children}
    </Component>
  );
}

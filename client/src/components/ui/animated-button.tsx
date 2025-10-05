import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button, ButtonProps } from "@/components/ui/button";

interface AnimatedButtonProps extends ButtonProps {
  children: React.ReactNode;
  glow?: boolean;
  cyber?: boolean;
}

export default function AnimatedButton({ 
  children, 
  className, 
  glow = false,
  cyber = false,
  ...props 
}: AnimatedButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
    >
      <Button
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          cyber && "btn-cyber",
          glow && "neon-glow hover:animate-glow-pulse",
          className
        )}
        {...props}
      >
        {cyber && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
        )}
        {children}
      </Button>
    </motion.div>
  );
}

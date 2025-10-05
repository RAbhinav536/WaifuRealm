import { cn } from "@/lib/utils";

interface GlitchTextProps {
  children: string;
  className?: string;
}

export default function GlitchText({ children, className }: GlitchTextProps) {
  return (
    <span
      className={cn("glitch-text", className)}
      data-text={children}
    >
      {children}
    </span>
  );
}

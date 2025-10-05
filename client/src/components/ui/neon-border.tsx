import { cn } from "@/lib/utils";

interface NeonBorderProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

export default function NeonBorder({ children, className, variant = 'primary' }: NeonBorderProps) {
  return (
    <div 
      className={cn(
        "relative overflow-hidden rounded-lg border-2 border-transparent bg-gradient-to-r p-[2px]",
        {
          'from-primary to-accent': variant === 'primary',
          'from-secondary to-primary': variant === 'secondary',
          'from-accent to-secondary': variant === 'accent',
        },
        className
      )}
    >
      <div className="relative bg-card rounded-[inherit] h-full w-full">
        {children}
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "interactive";
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "glass-morphism rounded-3xl backdrop-blur-xl border border-white/20",
          {
            "bg-white/10": variant === "default",
            "bg-white/20 shadow-2xl": variant === "elevated",
            "bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl": variant === "interactive"
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export { GlassCard };

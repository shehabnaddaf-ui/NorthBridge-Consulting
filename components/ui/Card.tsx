import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-sm border border-white/8 bg-bg-secondary/80 p-6 shadow-[0_4px_24px_rgba(0,0,0,0.2)] backdrop-blur-sm md:p-8 ${
        hover
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

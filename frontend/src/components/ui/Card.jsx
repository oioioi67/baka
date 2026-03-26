import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "bg-surface rounded-2xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] border border-slate-100",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

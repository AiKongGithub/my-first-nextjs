import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type PinkBadgeVariant = "default" | "success" | "warning" | "error" | "info";
type PinkBadgeSize = "sm" | "md" | "lg";

interface PinkBadgeProps {
  variant?: PinkBadgeVariant;
  size?: PinkBadgeSize;
  icon?: string;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<PinkBadgeVariant, string> = {
  default: "bg-pink-100 text-pink-700 border-pink-200",
  success: "bg-green-100 text-green-700 border-green-200",
  warning: "bg-yellow-100 text-yellow-700 border-yellow-200",
  error: "bg-red-100 text-red-700 border-red-200",
  info: "bg-blue-100 text-blue-700 border-blue-200",
};

const sizeStyles: Record<PinkBadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-1.5 text-base",
};

export function PinkBadge({
  variant = "default",
  size = "md",
  icon,
  className,
  children,
}: PinkBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
}

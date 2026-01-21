import { cn } from "@/lib/utils";
import { ReactNode } from "react";

// กำหนด Variants
type PinkCardVariant = "default" | "bordered" | "elevated" | "gradient";

interface PinkCardProps {
  variant?: PinkCardVariant;
  className?: string;
  children: ReactNode;
}

interface PinkCardHeaderProps {
  icon?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

interface PinkCardContentProps {
  className?: string;
  children: ReactNode;
}

interface PinkCardFooterProps {
  className?: string;
  children: ReactNode;
}

// Style mapping
const variantStyles: Record<PinkCardVariant, string> = {
  default: "bg-white border border-pink-200",
  bordered: "bg-white border-2 border-pink-400",
  elevated: "bg-white shadow-xl shadow-pink-200/50",
  gradient: "bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-200",
};

export function PinkCard({ variant = "default", className, children }: PinkCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 space-y-4",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </div>
  );
}

export function PinkCardHeader({ icon, title, subtitle, className }: PinkCardHeaderProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-center gap-2">
        {icon && <span className="text-2xl">{icon}</span>}
        <h3 className="text-xl font-bold text-pink-600">{title}</h3>
      </div>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
  );
}

export function PinkCardContent({ className, children }: PinkCardContentProps) {
  return <div className={cn("text-gray-600", className)}>{children}</div>;
}

export function PinkCardFooter({ className, children }: PinkCardFooterProps) {
  return (
    <div className={cn("pt-4 border-t border-pink-100", className)}>
      {children}
    </div>
  );
}

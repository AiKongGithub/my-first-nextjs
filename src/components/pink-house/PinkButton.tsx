import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

// กำหนด Variants ของ PinkButton
type PinkButtonVariant = "solid" | "outline" | "ghost" | "gradient";
type PinkButtonSize = "sm" | "md" | "lg";

interface PinkButtonProps extends Omit<ComponentProps<typeof Button>, "variant" | "size"> {
  variant?: PinkButtonVariant;
  size?: PinkButtonSize;
}

// Style mapping
const variantStyles: Record<PinkButtonVariant, string> = {
  solid: "bg-pink-500 hover:bg-pink-600 text-white",
  outline: "border-2 border-pink-500 text-pink-500 hover:bg-pink-50 bg-transparent",
  ghost: "text-pink-500 hover:bg-pink-100 bg-transparent",
  gradient: "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white",
};

const sizeStyles: Record<PinkButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-base",
  lg: "h-12 px-6 text-lg",
};

export function PinkButton({
  variant = "solid",
  size = "md",
  className,
  children,
  ...props
}: PinkButtonProps) {
  return (
    <Button
      className={cn(
        "rounded-full font-semibold transition-all duration-200",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

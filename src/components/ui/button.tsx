import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 touch-target active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-gradient-to-r from-primary to-primary-deep text-white shadow-warm hover:shadow-warm-lg hover:scale-[1.02] focus-visible:ring-primary",
        secondary:
          "rounded-full bg-cream text-primary border border-warm-border hover:bg-peach focus-visible:ring-primary",
        emergency:
          "rounded-full bg-gradient-to-r from-emergency to-emergency-dark text-white shadow-lg hover:shadow-xl hover:scale-[1.02] focus-visible:ring-emergency animate-pulse-emergency touch-target-emergency",
        outline:
          "rounded-full border-2 border-primary bg-transparent text-primary hover:bg-primary-light focus-visible:ring-primary",
        ghost:
          "rounded-xl text-primary hover:bg-primary-light/50 focus-visible:ring-primary",
        link:
          "text-primary underline-offset-4 hover:underline focus-visible:ring-primary",
        warm:
          "rounded-full bg-gradient-to-r from-orange-soft to-coral text-white shadow-warm hover:shadow-warm-lg hover:scale-[1.02] focus-visible:ring-accent",
      },
      size: {
        default: "h-12 px-6 py-3 text-base",
        sm: "h-10 px-5 py-2 text-sm",
        lg: "h-14 px-8 py-4 text-lg",
        icon: "h-12 w-12 rounded-full",
        "icon-sm": "h-10 w-10 rounded-full",
        "icon-lg": "h-14 w-14 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

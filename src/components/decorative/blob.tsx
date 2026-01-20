import { cn } from "@/lib/utils";

interface BlobProps {
  className?: string;
  variant?: "primary" | "accent" | "peach" | "teal";
  size?: "sm" | "md" | "lg" | "xl";
}

const variantColors = {
  primary: "bg-primary/5",
  accent: "bg-orange-soft/10",
  peach: "bg-peach",
  teal: "bg-primary-light/50",
};

const sizes = {
  sm: "w-24 h-24",
  md: "w-40 h-40",
  lg: "w-64 h-64",
  xl: "w-96 h-96",
};

export function Blob({ className, variant = "accent", size = "md" }: BlobProps) {
  return (
    <div
      className={cn(
        "absolute blob pointer-events-none",
        variantColors[variant],
        sizes[size],
        className
      )}
      aria-hidden="true"
    />
  );
}

export function Blob2({ className, variant = "peach", size = "md" }: BlobProps) {
  return (
    <div
      className={cn(
        "absolute blob-2 pointer-events-none",
        variantColors[variant],
        sizes[size],
        className
      )}
      aria-hidden="true"
    />
  );
}

// Decorative dots pattern
interface DotsProps {
  className?: string;
  count?: number;
}

export function DecorativeDots({ className, count = 9 }: DotsProps) {
  return (
    <div
      className={cn(
        "absolute grid grid-cols-3 gap-2 pointer-events-none opacity-20",
        className
      )}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-primary"
        />
      ))}
    </div>
  );
}

// Decorative circle
interface CircleProps {
  className?: string;
  variant?: "primary" | "accent" | "white";
  size?: "sm" | "md" | "lg";
}

const circleColors = {
  primary: "border-primary/20",
  accent: "border-orange-soft/30",
  white: "border-white/20",
};

const circleSizes = {
  sm: "w-16 h-16",
  md: "w-24 h-24",
  lg: "w-32 h-32",
};

export function DecorativeCircle({ className, variant = "accent", size = "md" }: CircleProps) {
  return (
    <div
      className={cn(
        "absolute rounded-full border-2 pointer-events-none",
        circleColors[variant],
        circleSizes[size],
        className
      )}
      aria-hidden="true"
    />
  );
}

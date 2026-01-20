import { cn } from "@/lib/utils";

interface DoctorAvatarProps {
  name: string;
  variant?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: "sm" | "md" | "lg";
  className?: string;
  isOnline?: boolean;
}

// Skin tone and accent color combinations for diversity
const avatarVariants = {
  1: { skin: "#8D5524", accent: "#0D7377", bg: "#E8F4F4" },
  2: { skin: "#C68642", accent: "#F4A261", bg: "#FEF6EE" },
  3: { skin: "#F1C27D", accent: "#2D8A39", bg: "#E8F5E9" },
  4: { skin: "#6B4423", accent: "#E63946", bg: "#FEEAEA" },
  5: { skin: "#FFDBAC", accent: "#0D7377", bg: "#E8F4F4" },
  6: { skin: "#D4A574", accent: "#F4A261", bg: "#FEF6EE" },
};

const sizes = {
  sm: { container: "w-12 h-12", head: 20, body: 14 },
  md: { container: "w-20 h-20 sm:w-24 sm:h-24", head: 32, body: 22 },
  lg: { container: "w-28 h-28", head: 44, body: 30 },
};

export function DoctorAvatar({
  name,
  variant = 1,
  size = "md",
  className,
  isOnline = false,
}: DoctorAvatarProps) {
  const colors = avatarVariants[variant];
  const sizeConfig = sizes[size];

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center overflow-hidden",
          sizeConfig.container
        )}
        style={{ backgroundColor: colors.bg }}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full"
          aria-label={`Avatar for ${name}`}
        >
          {/* Head */}
          <circle cx="32" cy="24" r={sizeConfig.head / 2 + 4} fill={colors.skin} />

          {/* Hair (simple rounded shape on top) */}
          <ellipse cx="32" cy="18" rx="12" ry="8" fill="#2D2D2D" />

          {/* Eyes */}
          <circle cx="27" cy="24" r="2" fill="#2D2D2D" />
          <circle cx="37" cy="24" r="2" fill="#2D2D2D" />

          {/* Smile */}
          <path
            d="M 28 30 Q 32 34 36 30"
            fill="none"
            stroke="#2D2D2D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Body/Shoulders with scrubs */}
          <ellipse cx="32" cy="54" rx={sizeConfig.body} ry="16" fill={colors.accent} />

          {/* Stethoscope hint */}
          <path
            d="M 26 44 Q 24 48 26 52"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Online indicator */}
      {isOnline && (
        <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-success border-2 border-white" />
      )}
    </div>
  );
}

// Simple initials avatar as fallback
interface InitialsAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  isOnline?: boolean;
}

const initialsSizes = {
  sm: "w-12 h-12 text-lg",
  md: "w-20 h-20 sm:w-24 sm:h-24 text-2xl",
  lg: "w-28 h-28 text-3xl",
};

const bgColors = [
  "bg-primary-light text-primary",
  "bg-peach text-orange-soft",
  "bg-green-100 text-success",
  "bg-red-100 text-emergency",
];

export function InitialsAvatar({
  name,
  size = "md",
  className,
  isOnline = false,
}: InitialsAvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Deterministic color based on name
  const colorIndex = name.length % bgColors.length;

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-heading font-semibold",
          initialsSizes[size],
          bgColors[colorIndex]
        )}
      >
        {initials}
      </div>
      {isOnline && (
        <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-success border-2 border-white" />
      )}
    </div>
  );
}

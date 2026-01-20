import * as React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  variant?: "default" | "telemedicine" | "pharmacy" | "emergency";
  className?: string;
}

const variantStyles = {
  default: {
    bg: "bg-white",
    iconBg: "bg-primary-light",
    iconColor: "text-primary",
    border: "border-gray-200",
  },
  telemedicine: {
    bg: "bg-white",
    iconBg: "bg-primary-light",
    iconColor: "text-primary",
    border: "border-primary/20",
  },
  pharmacy: {
    bg: "bg-white",
    iconBg: "bg-green-100",
    iconColor: "text-success",
    border: "border-success/20",
  },
  emergency: {
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    iconColor: "text-emergency",
    border: "border-emergency/20",
  },
};

export function ServiceCard({
  title,
  description,
  icon: Icon,
  href,
  variant = "default",
  className,
}: ServiceCardProps) {
  const styles = variantStyles[variant];

  return (
    <Link
      href={href}
      className={cn(
        "block rounded-xl border p-4 transition-all hover:shadow-md hover:-translate-y-0.5 sm:p-5",
        styles.bg,
        styles.border,
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg sm:h-14 sm:w-14",
            styles.iconBg
          )}
        >
          <Icon className={cn("h-6 w-6 sm:h-7 sm:w-7", styles.iconColor)} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-base font-semibold text-secondary sm:text-lg">
            {title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}

import * as React from "react";
import Link from "next/link";
import { Video, Pill, FileText, Calendar, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickAction {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  gradient: string;
  iconColor: string;
  bgPattern?: string;
}

const defaultActions: QuickAction[] = [
  {
    id: "consult",
    label: "Book Consultation",
    icon: Video,
    href: "/telemedicine",
    gradient: "from-primary/10 to-primary/5",
    iconColor: "text-primary",
  },
  {
    id: "pharmacy",
    label: "Order Medicine",
    icon: Pill,
    href: "/pharmacy",
    gradient: "from-success/10 to-success/5",
    iconColor: "text-success",
  },
  {
    id: "records",
    label: "Health Records",
    icon: FileText,
    href: "/records",
    gradient: "from-orange-soft/10 to-orange-soft/5",
    iconColor: "text-orange-soft",
  },
  {
    id: "appointments",
    label: "My Appointments",
    icon: Calendar,
    href: "/appointments",
    gradient: "from-coral/10 to-coral/5",
    iconColor: "text-coral",
  },
];

interface QuickActionsProps {
  actions?: QuickAction[];
  className?: string;
}

export function QuickActions({
  actions = defaultActions,
  className,
}: QuickActionsProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-4", className)}>
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.id}
            href={action.href}
            className={cn(
              "group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-warm-border bg-white p-5 shadow-warm transition-all hover:shadow-warm-lg hover:-translate-y-1 touch-target sm:gap-4 sm:p-6"
            )}
          >
            {/* Gradient background */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity group-hover:opacity-100",
                action.gradient
              )}
            />

            {/* Decorative corner accent */}
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-current opacity-5" />

            {/* Icon container with gradient */}
            <div
              className={cn(
                "relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-sm sm:h-16 sm:w-16",
                action.gradient.replace("/10", "/20").replace("/5", "/10")
              )}
            >
              <Icon className={cn("h-7 w-7 sm:h-8 sm:w-8", action.iconColor)} />
            </div>

            {/* Label */}
            <span className="relative text-center text-sm font-semibold text-secondary sm:text-base">
              {action.label}
            </span>

            {/* Hover arrow indicator */}
            <div className="absolute bottom-3 right-3 opacity-0 transition-opacity group-hover:opacity-50">
              <svg
                className="h-4 w-4 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Video, Pill, ClipboardList, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: Home,
  },
  {
    href: "/telemedicine",
    label: "Consult",
    icon: Video,
  },
  {
    href: "/pharmacy",
    label: "Pharmacy",
    icon: Pill,
  },
  {
    href: "/records",
    label: "Records",
    icon: ClipboardList,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: User,
  },
];

interface BottomNavProps {
  className?: string;
}

export function BottomNav({ className }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 bg-warm-white/95 shadow-[0_-4px_20px_rgba(244,162,97,0.1)] backdrop-blur pb-safe lg:hidden",
        className
      )}
    >
      <div className="mx-auto flex h-18 max-w-lg items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex min-w-[60px] flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2 transition-all touch-target",
                isActive
                  ? "text-primary"
                  : "text-gray-400 hover:text-gray-600"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {/* Active indicator pill */}
              {isActive && (
                <div className="absolute inset-x-2 -top-1 h-1 rounded-full bg-gradient-to-r from-primary to-primary-deep" />
              )}

              {/* Icon with background for active state */}
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl transition-all",
                  isActive
                    ? "bg-primary-light"
                    : "bg-transparent"
                )}
              >
                <Icon
                  className={cn(
                    "h-6 w-6 transition-all",
                    isActive ? "text-primary" : "text-gray-400"
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>

              <span
                className={cn(
                  "text-xs transition-all",
                  isActive ? "font-semibold text-primary" : "font-medium text-gray-400"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

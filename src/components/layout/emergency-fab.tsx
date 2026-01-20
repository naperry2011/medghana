"use client";

import * as React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmergencyFabProps {
  className?: string;
}

export function EmergencyFab({ className }: EmergencyFabProps) {
  return (
    <Link
      href="/emergency"
      className={cn(
        "fixed z-50 flex items-center justify-center rounded-full bg-emergency text-white shadow-lg transition-all",
        "hover:bg-emergency-dark hover:scale-105 hover:shadow-xl",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emergency/50",
        "animate-pulse-emergency touch-target-emergency",
        // Mobile: bottom right, above bottom nav
        "bottom-20 right-4 h-14 w-14",
        // Tablet: slightly larger
        "sm:h-16 sm:w-16",
        // Desktop: larger with label
        "lg:bottom-8 lg:right-8 lg:h-auto lg:w-auto lg:gap-2 lg:px-6 lg:py-4",
        className
      )}
      aria-label="Emergency Services"
    >
      <Phone className="h-6 w-6 sm:h-7 sm:w-7 lg:h-5 lg:w-5" />
      <span className="hidden font-semibold lg:inline">Emergency</span>
    </Link>
  );
}

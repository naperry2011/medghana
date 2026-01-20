"use client";

import * as React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmergencyBannerProps {
  className?: string;
}

export function EmergencyBanner({ className }: EmergencyBannerProps) {
  return (
    <Link
      href="/emergency"
      className={cn(
        "group relative block w-full overflow-hidden rounded-3xl bg-gradient-to-r from-emergency via-emergency to-emergency-dark p-5 text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.01] sm:p-6",
        className
      )}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Cross pattern */}
        <div className="absolute -right-4 -top-4 h-24 w-24 opacity-10">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <rect x="40" y="10" width="20" height="80" rx="4" />
            <rect x="10" y="40" width="80" height="20" rx="4" />
          </svg>
        </div>
        <div className="absolute -bottom-2 left-1/4 h-16 w-16 opacity-10">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <rect x="40" y="10" width="20" height="80" rx="4" />
            <rect x="10" y="40" width="80" height="20" rx="4" />
          </svg>
        </div>
        {/* Pulse rings */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2">
          <div className="h-32 w-32 rounded-full border border-white/10 animate-ping" style={{ animationDuration: '3s' }} />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Ambulance illustration */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm sm:h-16 sm:w-16">
            <svg
              viewBox="0 0 48 48"
              className="h-8 w-8 sm:h-10 sm:w-10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Ambulance body */}
              <rect x="4" y="18" width="30" height="16" rx="2" fill="white" fillOpacity="0.2" />
              {/* Cabin */}
              <path d="M34 22 L42 22 L44 28 L44 34 L34 34 Z" fill="white" fillOpacity="0.2" />
              {/* Cross */}
              <rect x="14" y="22" width="2" height="8" fill="currentColor" />
              <rect x="11" y="25" width="8" height="2" fill="currentColor" />
              {/* Wheels */}
              <circle cx="12" cy="36" r="4" fill="white" fillOpacity="0.3" />
              <circle cx="38" cy="36" r="4" fill="white" fillOpacity="0.3" />
              {/* Light */}
              <rect x="16" y="14" width="6" height="4" rx="1" fill="white" fillOpacity="0.5" />
            </svg>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold sm:text-xl">
              Emergency Services
            </h2>
            <p className="text-sm text-white/90 sm:text-base">
              24/7 Ambulance & Emergency Care
            </p>
          </div>
        </div>

        {/* Call button */}
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-emergency shadow-lg transition-transform group-hover:scale-110 sm:h-16 sm:w-16">
          <Phone className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-white/0 via-white/30 to-white/0" />
    </Link>
  );
}

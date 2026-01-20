"use client";

import { Blob, Blob2 } from "@/components/decorative";
import { cn } from "@/lib/utils";

interface WelcomeBannerProps {
  userName?: string;
  className?: string;
}

export function WelcomeBanner({ userName, className }: WelcomeBannerProps) {
  const greeting = getGreeting();

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-gradient-to-br from-cream via-peach to-orange-light/30 p-6 sm:p-8",
        className
      )}
    >
      {/* Decorative blobs */}
      <Blob
        variant="teal"
        size="lg"
        className="-top-20 -right-20 opacity-30"
      />
      <Blob2
        variant="accent"
        size="md"
        className="-bottom-10 -left-10 opacity-20"
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-2xl sm:text-3xl">
          <span className="font-heading font-bold text-secondary">
            {greeting}
            {userName && `, ${userName}`}
          </span>
          <span className="text-3xl" role="img" aria-label="waving hand">
            👋
          </span>
        </div>
        <p className="mt-2 text-gray-600 sm:text-lg">
          How can we help you today?
        </p>

        {/* Quick stats or info */}
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-medium text-gray-700">
              50+ doctors online
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 backdrop-blur-sm">
            <span className="text-sm font-medium text-gray-700">
              24/7 Emergency Support
            </span>
          </div>
        </div>
      </div>

      {/* Decorative illustration - simple geometric doctor */}
      <div className="absolute -bottom-4 right-4 hidden opacity-20 sm:block">
        <svg
          width="120"
          height="140"
          viewBox="0 0 120 140"
          fill="none"
          aria-hidden="true"
        >
          {/* Simple geometric doctor silhouette */}
          <circle cx="60" cy="35" r="25" fill="#0D7377" />
          <rect x="35" y="55" width="50" height="60" rx="10" fill="#0D7377" />
          <circle cx="60" cy="30" r="18" fill="#F4A261" opacity="0.5" />
          {/* Stethoscope hint */}
          <path
            d="M 45 70 Q 40 90 50 100"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

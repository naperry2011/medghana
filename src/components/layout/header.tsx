"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, MapPin, User, Bell, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-warm-white/95 shadow-warm-sm backdrop-blur supports-[backdrop-filter]:bg-warm-white/80",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-deep shadow-warm-sm sm:h-11 sm:w-11">
              <span className="text-lg font-bold text-white sm:text-xl">M</span>
              {/* Accent dot */}
              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-warm-white bg-orange-soft" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold text-secondary sm:text-xl">
                MedGhana
              </span>
              <span className="hidden text-xs text-gray-500 sm:block">
                Healthcare at your fingertips
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/telemedicine"
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-primary-light hover:text-primary"
            >
              Telemedicine
            </Link>
            <Link
              href="/pharmacy"
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-primary-light hover:text-primary"
            >
              Pharmacy
            </Link>
            <Link
              href="/emergency"
              className="rounded-full bg-emergency/10 px-4 py-2 text-sm font-medium text-emergency transition-all hover:bg-emergency/20"
            >
              Emergency
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Location - Desktop only */}
            <button className="hidden items-center gap-1.5 rounded-full bg-cream px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-peach md:flex">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="max-w-[120px] truncate">Accra, Ghana</span>
            </button>

            {/* Search - Desktop only */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden md:flex"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="relative"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emergency text-[10px] font-bold text-white">
                2
              </span>
            </Button>

            {/* Profile */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-soft to-coral text-white sm:h-10 sm:w-10">
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-warm-border pb-4 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              <Link
                href="/telemedicine"
                className="rounded-xl px-4 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-primary-light hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Telemedicine
              </Link>
              <Link
                href="/pharmacy"
                className="rounded-xl px-4 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-primary-light hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Pharmacy
              </Link>
              <Link
                href="/emergency"
                className="rounded-xl bg-emergency/10 px-4 py-3 text-base font-medium text-emergency transition-colors hover:bg-emergency/20"
                onClick={() => setIsMenuOpen(false)}
              >
                Emergency Services
              </Link>
            </nav>
            <div className="mt-4 flex items-center gap-2 rounded-full bg-cream mx-4 px-4 py-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm text-gray-600">Accra, Ghana</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

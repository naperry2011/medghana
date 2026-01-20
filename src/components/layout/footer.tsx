import * as React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "hidden border-t border-gray-200 bg-secondary text-white lg:block",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-white">M</span>
              </div>
              <span className="font-heading text-xl font-bold">MedGhana</span>
            </Link>
            <p className="mt-4 text-sm text-gray-300">
              Ghana&apos;s unified healthcare platform combining telemedicine,
              pharmacy delivery, and emergency response services.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/telemedicine"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Telemedicine
                </Link>
              </li>
              <li>
                <Link
                  href="/pharmacy"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Pharmacy Delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/emergency"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Emergency Services
                </Link>
              </li>
              <li>
                <Link
                  href="/records"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Health Records
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/help"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <Phone className="h-4 w-4 text-primary" />
                <span>+233 XX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@medghana.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <span>Accra, Ghana</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MedGhana. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

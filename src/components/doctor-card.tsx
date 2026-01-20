import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  imageUrl?: string;
  nextAvailable?: string;
  isOnline?: boolean;
  className?: string;
}

export function DoctorCard({
  id,
  name,
  specialty,
  rating,
  reviewCount,
  imageUrl,
  nextAvailable = "Available now",
  isOnline = false,
  className,
}: DoctorCardProps) {
  return (
    <div
      className={cn(
        "flex w-[200px] shrink-0 flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:w-[240px]",
        className
      )}
    >
      {/* Doctor Image */}
      <div className="relative mx-auto mb-3">
        <div className="h-20 w-20 overflow-hidden rounded-full bg-gray-200 sm:h-24 sm:w-24">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={name}
              width={96}
              height={96}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-primary-light text-2xl font-semibold text-primary">
              {name.charAt(0)}
            </div>
          )}
        </div>
        {isOnline && (
          <div className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-success" />
        )}
      </div>

      {/* Doctor Info */}
      <div className="flex-1 text-center">
        <h3 className="font-heading text-base font-semibold text-secondary line-clamp-1 sm:text-lg">
          {name}
        </h3>
        <p className="mt-0.5 text-sm text-gray-500">{specialty}</p>

        {/* Rating */}
        <div className="mt-2 flex items-center justify-center gap-1">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="font-mono text-sm font-medium text-secondary">
            {rating.toFixed(1)}
          </span>
          <span className="text-sm text-gray-400">({reviewCount})</span>
        </div>

        {/* Availability */}
        <div className="mt-2 flex items-center justify-center gap-1 text-sm text-gray-500">
          <Clock className="h-3.5 w-3.5" />
          <span>{nextAvailable}</span>
        </div>
      </div>

      {/* Action */}
      <Button asChild size="sm" className="mt-4 w-full">
        <Link href={`/telemedicine/doctor/${id}`}>Book Now</Link>
      </Button>
    </div>
  );
}

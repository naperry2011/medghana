import * as React from "react";
import Link from "next/link";
import { Calendar, Clock, Video, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AppointmentCardProps {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: "video" | "in-person";
  status: "upcoming" | "in-progress" | "completed" | "cancelled";
  location?: string;
  className?: string;
}

const statusStyles = {
  upcoming: { variant: "default" as const, label: "Upcoming" },
  "in-progress": { variant: "success" as const, label: "In Progress" },
  completed: { variant: "secondary" as const, label: "Completed" },
  cancelled: { variant: "emergency" as const, label: "Cancelled" },
};

export function AppointmentCard({
  id,
  doctorName,
  specialty,
  date,
  time,
  type,
  status,
  location,
  className,
}: AppointmentCardProps) {
  const statusConfig = statusStyles[status];

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Doctor Info */}
          <h3 className="font-heading text-base font-semibold text-secondary sm:text-lg">
            {doctorName}
          </h3>
          <p className="text-sm text-gray-500">{specialty}</p>

          {/* Date & Time */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-primary" />
              {date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary" />
              {time}
            </span>
          </div>

          {/* Type & Location */}
          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            {type === "video" ? (
              <span className="flex items-center gap-1.5">
                <Video className="h-4 w-4 text-primary" />
                Video Consultation
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {location || "In-Person Visit"}
              </span>
            )}
          </div>
        </div>

        {/* Status Badge */}
        <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
      </div>

      {/* Actions */}
      {status === "upcoming" && (
        <div className="mt-4 flex gap-2">
          {type === "video" && (
            <Button asChild size="sm" className="flex-1">
              <Link href={`/telemedicine/call/${id}`}>Join Call</Link>
            </Button>
          )}
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/appointments/${id}`}>View Details</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

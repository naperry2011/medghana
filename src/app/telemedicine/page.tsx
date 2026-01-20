import { Metadata } from "next";
import { Filter, Clock, Video, CheckCircle } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { DoctorCard } from "@/components/doctor-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Telemedicine - MedGhana",
  description: "Connect with certified doctors via video consultation from anywhere in Ghana.",
};

// Mock data for doctors
const doctors = [
  {
    id: "1",
    name: "Dr. Kwame Asante",
    specialty: "General Medicine",
    rating: 4.9,
    reviewCount: 128,
    isOnline: true,
    nextAvailable: "Available now",
  },
  {
    id: "2",
    name: "Dr. Abena Mensah",
    specialty: "Pediatrics",
    rating: 4.8,
    reviewCount: 95,
    isOnline: true,
    nextAvailable: "In 15 mins",
  },
  {
    id: "3",
    name: "Dr. Kofi Owusu",
    specialty: "Cardiology",
    rating: 4.9,
    reviewCount: 156,
    isOnline: false,
    nextAvailable: "Tomorrow 9 AM",
  },
  {
    id: "4",
    name: "Dr. Ama Boateng",
    specialty: "Dermatology",
    rating: 4.7,
    reviewCount: 82,
    isOnline: true,
    nextAvailable: "In 30 mins",
  },
  {
    id: "5",
    name: "Dr. Yaw Mensah",
    specialty: "Internal Medicine",
    rating: 4.8,
    reviewCount: 110,
    isOnline: true,
    nextAvailable: "Available now",
  },
  {
    id: "6",
    name: "Dr. Efua Asare",
    specialty: "Gynecology",
    rating: 4.9,
    reviewCount: 143,
    isOnline: false,
    nextAvailable: "Today 4 PM",
  },
];

const specialties = [
  "All",
  "General Medicine",
  "Pediatrics",
  "Cardiology",
  "Dermatology",
  "Internal Medicine",
  "Gynecology",
];

const benefits = [
  {
    icon: Video,
    title: "Video Consultations",
    description: "Face-to-face consultations from the comfort of your home",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Access healthcare anytime, day or night",
  },
  {
    icon: CheckCircle,
    title: "Certified Doctors",
    description: "All our doctors are licensed and verified",
  },
];

export default function TelemedicinePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-8">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-deep p-6 text-white sm:p-8 lg:p-10">
          <h1 className="font-heading text-2xl font-bold sm:text-3xl lg:text-4xl">
            Telemedicine Services
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-white/90">
            Connect with certified doctors via video consultation from anywhere in Ghana.
            Get medical advice, prescriptions, and follow-ups without leaving your home.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2"
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{benefit.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="mb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchBar placeholder="Search doctors by name or specialty..." />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Specialty Filters */}
        <div className="mt-4 flex flex-wrap gap-2">
          {specialties.map((specialty, index) => (
            <Badge
              key={specialty}
              variant={index === 0 ? "default" : "outline"}
              className="cursor-pointer px-3 py-1.5 text-sm"
            >
              {specialty}
            </Badge>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mb-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card>
            <CardContent className="flex flex-col items-center p-4 text-center">
              <span className="font-mono text-2xl font-bold text-primary">500+</span>
              <span className="text-sm text-gray-500">Certified Doctors</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4 text-center">
              <span className="font-mono text-2xl font-bold text-primary">50K+</span>
              <span className="text-sm text-gray-500">Consultations</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4 text-center">
              <span className="font-mono text-2xl font-bold text-primary">4.8</span>
              <span className="text-sm text-gray-500">Average Rating</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4 text-center">
              <span className="font-mono text-2xl font-bold text-primary">&lt;5min</span>
              <span className="text-sm text-gray-500">Avg Wait Time</span>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Online Now */}
      <section className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <div className="h-3 w-3 animate-pulse rounded-full bg-success" />
          <h2 className="font-heading text-lg font-semibold text-secondary sm:text-xl">
            Available Now
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {doctors
            .filter((doc) => doc.isOnline)
            .map((doctor) => (
              <DoctorCard key={doctor.id} {...doctor} />
            ))}
        </div>
      </section>

      {/* All Doctors */}
      <section className="mb-8">
        <h2 className="mb-4 font-heading text-lg font-semibold text-secondary sm:text-xl">
          All Doctors
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} {...doctor} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-8">
        <h2 className="mb-6 font-heading text-lg font-semibold text-secondary sm:text-xl">
          How It Works
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              step: 1,
              title: "Choose a Doctor",
              description: "Browse our certified doctors and select one based on specialty and availability.",
            },
            {
              step: 2,
              title: "Book Appointment",
              description: "Schedule a video consultation at a time that works for you.",
            },
            {
              step: 3,
              title: "Start Consultation",
              description: "Join the video call and get professional medical advice from home.",
            },
          ].map((item) => (
            <Card key={item.step} className="relative">
              <CardContent className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Video, Pill, Ambulance, Heart, Stethoscope, Clock } from "lucide-react";
import { WelcomeBanner } from "@/components/welcome-banner";
import { EmergencyBanner } from "@/components/emergency-banner";
import { ServiceCard } from "@/components/service-card";
import { QuickActions } from "@/components/quick-actions";
import { DoctorCard } from "@/components/doctor-card";
import { AppointmentCard } from "@/components/appointment-card";
import { OrderTracker } from "@/components/order-tracker";
import { SearchBar } from "@/components/search-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Blob, Blob2 } from "@/components/decorative";

// Mock data for demo
const featuredDoctors = [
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
];

const healthTips = [
  {
    id: "1",
    title: "Stay Hydrated",
    description: "Drink at least 8 glasses of water daily, especially in Ghana's warm climate.",
    icon: Heart,
    color: "text-coral",
    bg: "bg-coral/10",
  },
  {
    id: "2",
    title: "Regular Check-ups",
    description: "Schedule routine health screenings to catch issues early.",
    icon: Stethoscope,
    color: "text-primary",
    bg: "bg-primary-light",
  },
  {
    id: "3",
    title: "Medication Timing",
    description: "Take your medications at the same time daily for best results.",
    icon: Clock,
    color: "text-orange-soft",
    bg: "bg-peach",
  },
];

export default function Home() {
  // Mock: User has an upcoming appointment
  const hasUpcomingAppointment = true;
  // Mock: User has an active order
  const hasActiveOrder = true;

  return (
    <div className="relative">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Blob variant="accent" size="xl" className="-top-40 -right-40 opacity-30" />
        <Blob2 variant="teal" size="lg" className="top-1/3 -left-32 opacity-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <section className="mb-8">
          <WelcomeBanner userName="Kofi" />
        </section>

        {/* Search Bar */}
        <section className="mb-8">
          <SearchBar />
        </section>

        {/* Emergency Banner */}
        <section className="mb-10">
          <EmergencyBanner />
        </section>

        {/* Quick Actions */}
        <section className="mb-10">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-primary to-primary-deep" />
            <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
              Quick Actions
            </h2>
          </div>
          <QuickActions />
        </section>

        {/* Upcoming Appointment (conditional) */}
        {hasUpcomingAppointment && (
          <section className="mb-10">
            <div className="mb-5 flex items-center gap-2">
              <div className="h-1 w-8 rounded-full bg-gradient-to-r from-orange-soft to-coral" />
              <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
                Upcoming Appointment
              </h2>
            </div>
            <AppointmentCard
              id="apt-001"
              doctorName="Dr. Kwame Asante"
              specialty="General Medicine"
              date="Today, Jan 19"
              time="3:00 PM"
              type="video"
              status="upcoming"
            />
          </section>
        )}

        {/* Active Order (conditional) */}
        {hasActiveOrder && (
          <section className="mb-10">
            <div className="mb-5 flex items-center gap-2">
              <div className="h-1 w-8 rounded-full bg-gradient-to-r from-success to-primary" />
              <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
                Active Order
              </h2>
            </div>
            <OrderTracker
              orderId="ORD-2024"
              pharmacyName="HealthPlus Pharmacy"
              itemCount={3}
              status="out-for-delivery"
              estimatedDelivery="Today by 5:00 PM"
            />
          </section>
        )}

        {/* Services Section */}
        <section className="mb-10 rounded-3xl bg-white/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-primary to-orange-soft" />
            <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
              Our Services
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              title="Telemedicine"
              description="Connect with certified doctors via video consultation from anywhere."
              icon={Video}
              href="/telemedicine"
              variant="telemedicine"
            />
            <ServiceCard
              title="Pharmacy Delivery"
              description="Order medications and have them delivered to your doorstep."
              icon={Pill}
              href="/pharmacy"
              variant="pharmacy"
            />
            <ServiceCard
              title="Emergency Services"
              description="24/7 ambulance services and emergency medical response."
              icon={Ambulance}
              href="/emergency"
              variant="emergency"
            />
          </div>
        </section>

        {/* Featured Doctors */}
        <section className="mb-10">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 rounded-full bg-gradient-to-r from-primary to-primary-deep" />
              <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
                Featured Doctors
              </h2>
            </div>
            <a
              href="/telemedicine"
              className="rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >
              View All
            </a>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 scrollbar-hide">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} {...doctor} />
            ))}
          </div>
        </section>

        {/* Health Tips */}
        <section className="mb-10">
          <div className="mb-5 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-coral to-orange-soft" />
            <h2 className="font-heading text-lg font-bold text-secondary sm:text-xl">
              Health Tips
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {healthTips.map((tip) => {
              const Icon = tip.icon;
              return (
                <Card key={tip.id} className="border-0 bg-white">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tip.bg}`}>
                        <Icon className={`h-5 w-5 ${tip.color}`} />
                      </div>
                      <CardTitle className="text-base">{tip.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-10">
          <Card className="relative overflow-hidden border-0 bg-gradient-to-r from-primary via-primary to-primary-deep text-white">
            {/* Decorative elements */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5" />

            <CardContent className="relative p-6 sm:p-8">
              <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:justify-between">
                <div className="mb-5 sm:mb-0">
                  <h3 className="font-heading text-xl font-bold sm:text-2xl">
                    Need Medical Assistance?
                  </h3>
                  <p className="mt-2 text-white/90 max-w-md">
                    Our certified doctors are available 24/7 for your healthcare needs. Book a consultation now.
                  </p>
                </div>
                <a
                  href="/telemedicine"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-primary shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  Book Consultation
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

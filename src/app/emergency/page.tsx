import { Metadata } from "next";
import {
  Phone,
  Ambulance,
  MapPin,
  Clock,
  AlertTriangle,
  Heart,
  Flame,
  Shield,
  Hospital,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Emergency Services - MedGhana",
  description: "24/7 emergency medical services including ambulance dispatch and emergency care across Ghana.",
};

const emergencyContacts = [
  {
    id: "1",
    name: "MedGhana Emergency",
    number: "191",
    description: "24/7 ambulance and emergency medical services",
    icon: Ambulance,
    color: "bg-emergency",
  },
  {
    id: "2",
    name: "Ghana Police",
    number: "191",
    description: "Police emergency services",
    icon: Shield,
    color: "bg-blue-600",
  },
  {
    id: "3",
    name: "Fire Service",
    number: "192",
    description: "Ghana National Fire Service",
    icon: Flame,
    color: "bg-orange-600",
  },
  {
    id: "4",
    name: "Ambulance Service",
    number: "193",
    description: "National Ambulance Service",
    icon: Ambulance,
    color: "bg-primary",
  },
];

const nearbyHospitals = [
  {
    id: "1",
    name: "Korle Bu Teaching Hospital",
    type: "Government Hospital",
    distance: "2.5 km",
    hasEmergency: true,
    address: "Guggisberg Ave, Accra",
  },
  {
    id: "2",
    name: "37 Military Hospital",
    type: "Military Hospital",
    distance: "4.1 km",
    hasEmergency: true,
    address: "Liberation Road, Accra",
  },
  {
    id: "3",
    name: "Ridge Hospital",
    type: "Government Hospital",
    distance: "3.2 km",
    hasEmergency: true,
    address: "Castle Road, Accra",
  },
];

const emergencyTips = [
  {
    title: "Stay Calm",
    description: "Take deep breaths and assess the situation clearly.",
  },
  {
    title: "Call for Help",
    description: "Dial emergency services immediately and provide clear information.",
  },
  {
    title: "Share Location",
    description: "Give precise location details or share your GPS coordinates.",
  },
  {
    title: "Follow Instructions",
    description: "Listen to the dispatcher and follow their guidance carefully.",
  },
];

export default function EmergencyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Emergency Alert Banner */}
      <section className="mb-6">
        <div className="rounded-2xl bg-gradient-to-r from-emergency to-emergency-dark p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 sm:mb-0 sm:mr-6">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h1 className="font-heading text-2xl font-bold sm:text-3xl">
                Emergency Services
              </h1>
              <p className="mt-1 text-white/90">
                24/7 emergency medical response across Ghana
              </p>
            </div>
            <div className="mt-4 sm:ml-6 sm:mt-0">
              <a
                href="tel:191"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-white px-8 font-semibold text-emergency transition-transform hover:scale-105 touch-target-emergency"
              >
                <Phone className="h-6 w-6" />
                <span className="font-mono text-xl">Call 191</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="mb-8">
        <h2 className="mb-4 font-heading text-lg font-semibold text-secondary sm:text-xl">
          Emergency Contacts
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {emergencyContacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <a
                key={contact.id}
                href={`tel:${contact.number}`}
                className="block"
              >
                <Card className="transition-all hover:shadow-md hover:-translate-y-0.5">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full ${contact.color}`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-secondary">{contact.name}</h3>
                      <p className="text-sm text-gray-500">{contact.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-2xl font-bold text-emergency">
                        {contact.number}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </section>

      {/* Request Ambulance */}
      <section className="mb-8">
        <Card className="border-emergency/30 bg-red-50">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left">
              <div className="mb-4 sm:mb-0 sm:mr-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emergency/10">
                  <Ambulance className="h-8 w-8 text-emergency" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-xl font-bold text-emergency">
                  Need an Ambulance?
                </h3>
                <p className="mt-1 text-gray-600">
                  Request immediate ambulance dispatch to your location.
                  Our team will track your GPS and send help right away.
                </p>
              </div>
              <div className="mt-4 flex gap-3 sm:ml-6 sm:mt-0">
                <Button variant="emergency" size="lg" className="gap-2">
                  <Phone className="h-5 w-5" />
                  Request Ambulance
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Nearby Hospitals */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-secondary sm:text-xl">
            Nearby Hospitals
          </h2>
          <Button variant="outline" size="sm" className="gap-2">
            <MapPin className="h-4 w-4" />
            View Map
          </Button>
        </div>
        <div className="space-y-4">
          {nearbyHospitals.map((hospital) => (
            <Card key={hospital.id}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
                  <Hospital className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-secondary truncate">{hospital.name}</h3>
                    {hospital.hasEmergency && (
                      <span className="shrink-0 rounded bg-emergency/10 px-2 py-0.5 text-xs font-medium text-emergency">
                        24/7 ER
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{hospital.type}</p>
                  <p className="text-sm text-gray-400">{hospital.address}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-medium text-primary">
                    {hospital.distance}
                  </span>
                  <p className="text-xs text-gray-400">away</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Emergency Tips */}
      <section className="mb-8">
        <h2 className="mb-4 font-heading text-lg font-semibold text-secondary sm:text-xl">
          What to Do in an Emergency
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {emergencyTips.map((tip, index) => (
            <Card key={tip.title}>
              <CardContent className="p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-secondary">{tip.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* First Aid Section */}
      <section className="mb-8">
        <Card className="bg-surface border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-emergency" />
              Basic First Aid
            </CardTitle>
            <CardDescription>
              While waiting for emergency services, here are some basic first aid guidelines.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-4">
                <h4 className="font-semibold text-secondary">CPR (Adults)</h4>
                <ul className="mt-2 space-y-1 text-sm text-gray-600">
                  <li>• 30 chest compressions</li>
                  <li>• 2 rescue breaths</li>
                  <li>• Repeat until help arrives</li>
                </ul>
              </div>
              <div className="rounded-lg bg-white p-4">
                <h4 className="font-semibold text-secondary">Choking</h4>
                <ul className="mt-2 space-y-1 text-sm text-gray-600">
                  <li>• 5 back blows between shoulder blades</li>
                  <li>• 5 abdominal thrusts</li>
                  <li>• Alternate until cleared</li>
                </ul>
              </div>
              <div className="rounded-lg bg-white p-4">
                <h4 className="font-semibold text-secondary">Severe Bleeding</h4>
                <ul className="mt-2 space-y-1 text-sm text-gray-600">
                  <li>• Apply direct pressure</li>
                  <li>• Elevate the wound</li>
                  <li>• Do not remove embedded objects</li>
                </ul>
              </div>
              <div className="rounded-lg bg-white p-4">
                <h4 className="font-semibold text-secondary">Burns</h4>
                <ul className="mt-2 space-y-1 text-sm text-gray-600">
                  <li>• Cool with running water (10-20 min)</li>
                  <li>• Do not apply ice or butter</li>
                  <li>• Cover loosely with clean cloth</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Emergency Reminder */}
      <section className="mb-8">
        <div className="rounded-xl bg-secondary p-6 text-center text-white">
          <Clock className="mx-auto h-8 w-8 text-accent" />
          <h3 className="mt-3 font-heading text-lg font-bold">
            Every Second Counts
          </h3>
          <p className="mt-1 text-white/80">
            In a medical emergency, call 191 immediately. Don&apos;t wait.
          </p>
        </div>
      </section>
    </div>
  );
}

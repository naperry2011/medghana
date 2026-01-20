import { Metadata } from "next";
import { Pill, Truck, ShieldCheck, Clock, Upload, Search, ShoppingCart, MapPin } from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Pharmacy Delivery - MedGhana",
  description: "Order medications online and get them delivered to your doorstep across Ghana.",
};

// Mock data
const categories = [
  { id: "1", name: "Pain Relief", count: 45 },
  { id: "2", name: "Vitamins", count: 78 },
  { id: "3", name: "Antibiotics", count: 32 },
  { id: "4", name: "First Aid", count: 56 },
  { id: "5", name: "Diabetes Care", count: 24 },
  { id: "6", name: "Heart Health", count: 18 },
];

const featuredProducts = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    brand: "Efpac",
    price: 15.00,
    originalPrice: 18.00,
    inStock: true,
    requiresPrescription: false,
  },
  {
    id: "2",
    name: "Vitamin C 1000mg",
    brand: "Nature's Plus",
    price: 45.00,
    inStock: true,
    requiresPrescription: false,
  },
  {
    id: "3",
    name: "Amoxicillin 500mg",
    brand: "GSK",
    price: 28.00,
    inStock: true,
    requiresPrescription: true,
  },
  {
    id: "4",
    name: "Metformin 500mg",
    brand: "Merck",
    price: 35.00,
    inStock: false,
    requiresPrescription: true,
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Same-day delivery in Accra, next-day across Ghana",
  },
  {
    icon: ShieldCheck,
    title: "Genuine Medicines",
    description: "100% authentic products from licensed pharmacies",
  },
  {
    icon: Clock,
    title: "24/7 Ordering",
    description: "Place orders anytime, track delivery in real-time",
  },
];

export default function PharmacyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-8">
        <div className="rounded-2xl bg-gradient-to-r from-success to-green-700 p-6 text-white sm:p-8 lg:p-10">
          <h1 className="font-heading text-2xl font-bold sm:text-3xl lg:text-4xl">
            Pharmacy Delivery
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-white/90">
            Order your medications online and get them delivered to your doorstep.
            Fast, reliable, and always genuine.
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

      {/* Search */}
      <section className="mb-8">
        <SearchBar placeholder="Search medicines, health products..." />
      </section>

      {/* Quick Actions */}
      <section className="mb-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="cursor-pointer transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-secondary">Upload Prescription</span>
            </CardContent>
          </Card>
          <Card className="cursor-pointer transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Search className="h-6 w-6 text-success" />
              </div>
              <span className="text-sm font-medium text-secondary">Search Medicine</span>
            </CardContent>
          </Card>
          <Card className="cursor-pointer transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                <ShoppingCart className="h-6 w-6 text-amber-600" />
              </div>
              <span className="text-sm font-medium text-secondary">Reorder</span>
            </CardContent>
          </Card>
          <Card className="cursor-pointer transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-secondary">Find Pharmacy</span>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Categories */}
      <section className="mb-8">
        <h2 className="mb-4 font-heading text-lg font-semibold text-secondary sm:text-xl">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <CardContent className="p-4 text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
                  <Pill className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-sm font-medium text-secondary">{category.name}</h3>
                <p className="text-xs text-gray-500">{category.count} products</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-secondary sm:text-xl">
            Featured Products
          </h2>
          <a href="#" className="text-sm font-medium text-primary hover:text-primary-deep">
            View All
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative h-40 bg-gray-100">
                <div className="flex h-full items-center justify-center">
                  <Pill className="h-16 w-16 text-gray-300" />
                </div>
                {product.requiresPrescription && (
                  <Badge
                    variant="warning"
                    className="absolute left-2 top-2"
                  >
                    Prescription Required
                  </Badge>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Badge variant="secondary">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <p className="text-xs text-gray-500">{product.brand}</p>
                <h3 className="font-medium text-secondary line-clamp-1">{product.name}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-mono text-lg font-bold text-primary">
                    GH₵{product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono text-sm text-gray-400 line-through">
                      GH₵{product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <Button
                  className="mt-3 w-full"
                  size="sm"
                  disabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Notify Me"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Upload Prescription CTA */}
      <section className="mb-8">
        <Card className="overflow-hidden">
          <div className="flex flex-col sm:flex-row">
            <div className="flex-1 p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-secondary sm:text-2xl">
                Have a Prescription?
              </h3>
              <p className="mt-2 text-gray-500">
                Upload your prescription and we&apos;ll deliver your medicines to your doorstep.
                Our pharmacists will verify and process your order.
              </p>
              <Button className="mt-4 gap-2">
                <Upload className="h-4 w-4" />
                Upload Prescription
              </Button>
            </div>
            <div className="hidden h-48 w-full bg-primary-light sm:block sm:h-auto sm:w-64">
              <div className="flex h-full items-center justify-center">
                <Upload className="h-20 w-20 text-primary/30" />
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Delivery Info */}
      <section className="mb-8">
        <h2 className="mb-4 font-heading text-lg font-semibold text-secondary sm:text-xl">
          Delivery Information
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-5 w-5 text-primary" />
                Greater Accra
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Same-day delivery for orders before 2 PM</CardDescription>
              <p className="mt-2 font-mono text-sm font-medium text-success">GH₵10.00</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-5 w-5 text-primary" />
                Major Cities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Next-day delivery to Kumasi, Takoradi, Tamale</CardDescription>
              <p className="mt-2 font-mono text-sm font-medium text-success">GH₵20.00</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-5 w-5 text-primary" />
                Other Regions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>2-3 business days delivery nationwide</CardDescription>
              <p className="mt-2 font-mono text-sm font-medium text-success">GH₵30.00</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

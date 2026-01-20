import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-light">
        <span className="font-mono text-4xl font-bold text-primary">404</span>
      </div>
      <h1 className="font-heading text-2xl font-bold text-secondary sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-gray-500">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
        It might have been moved or doesn&apos;t exist.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Go Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="javascript:history.back()">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Link>
        </Button>
      </div>
    </div>
  );
}

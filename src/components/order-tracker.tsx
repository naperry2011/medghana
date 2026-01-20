import * as React from "react";
import Link from "next/link";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type OrderStatus = "processing" | "shipped" | "out-for-delivery" | "delivered";

interface OrderTrackerProps {
  orderId: string;
  pharmacyName: string;
  itemCount: number;
  status: OrderStatus;
  estimatedDelivery?: string;
  className?: string;
}

const statusConfig: Record<
  OrderStatus,
  { icon: React.ElementType; label: string; color: string }
> = {
  processing: {
    icon: Clock,
    label: "Processing",
    color: "text-warning",
  },
  shipped: {
    icon: Package,
    label: "Shipped",
    color: "text-primary",
  },
  "out-for-delivery": {
    icon: Truck,
    label: "Out for Delivery",
    color: "text-success",
  },
  delivered: {
    icon: CheckCircle,
    label: "Delivered",
    color: "text-success",
  },
};

const statusSteps: OrderStatus[] = [
  "processing",
  "shipped",
  "out-for-delivery",
  "delivered",
];

export function OrderTracker({
  orderId,
  pharmacyName,
  itemCount,
  status,
  estimatedDelivery,
  className,
}: OrderTrackerProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;
  const currentStepIndex = statusSteps.indexOf(status);

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <StatusIcon className={cn("h-5 w-5", config.color)} />
            <span className={cn("font-medium", config.color)}>
              {config.label}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Order #{orderId} • {itemCount} item{itemCount > 1 ? "s" : ""}
          </p>
          <p className="text-sm text-gray-500">{pharmacyName}</p>
        </div>
        <Badge variant="default">Active</Badge>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between">
          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const StepIcon = statusConfig[step].icon;
            return (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full",
                      isCompleted ? "bg-primary text-white" : "bg-gray-200 text-gray-400"
                    )}
                  >
                    <StepIcon className="h-4 w-4" />
                  </div>
                  <span className="mt-1 hidden text-xs text-gray-500 sm:block">
                    {statusConfig[step].label.split(" ")[0]}
                  </span>
                </div>
                {index < statusSteps.length - 1 && (
                  <div
                    className={cn(
                      "h-1 flex-1 mx-1 rounded-full",
                      index < currentStepIndex ? "bg-primary" : "bg-gray-200"
                    )}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Estimated Delivery */}
      {estimatedDelivery && status !== "delivered" && (
        <p className="mt-3 text-center text-sm text-gray-500">
          Estimated delivery: <span className="font-medium">{estimatedDelivery}</span>
        </p>
      )}

      {/* Action */}
      <Button asChild variant="outline" size="sm" className="mt-4 w-full">
        <Link href={`/pharmacy/orders/${orderId}`}>Track Order</Link>
      </Button>
    </div>
  );
}

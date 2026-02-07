import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

const plans = [
  { id: "free", name: "Free", price: "$0", period: "/month" },
  { id: "pro", name: "Pro", price: "$19", period: "/month", recommended: true },
  { id: "enterprise", name: "Enterprise", price: "Custom", period: "" },
];

export function CheckoutPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="container mx-auto max-w-4xl py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Checkout</h1>
        <p className="text-muted-foreground mt-1">
          Subscription purchase and upgrade
        </p>
      </div>

      <div className="flex gap-4 mb-6">
        <Button
          variant={billingPeriod === "monthly" ? "default" : "outline"}
          onClick={() => setBillingPeriod("monthly")}
        >
          Monthly
        </Button>
        <Button
          variant={billingPeriod === "annual" ? "default" : "outline"}
          onClick={() => setBillingPeriod("annual")}
        >
          Annual (save 20%)
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={plan.recommended ? "border-primary shadow-lg" : ""}
          >
            <CardHeader>
              {plan.recommended && (
                <span className="text-xs font-medium text-primary">Recommended</span>
              )}
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                <span className="text-2xl font-semibold text-foreground">
                  {plan.price}
                </span>
                {plan.period}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                variant={plan.recommended ? "default" : "outline"}
                className="w-full"
              >
                Select
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment form</CardTitle>
          <CardDescription>Card, billing address, coupon</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Card number</Label>
            <Input placeholder="4242 4242 4242 4242" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Expiry</Label>
              <Input placeholder="MM/YY" />
            </div>
            <div className="space-y-2">
              <Label>CVC</Label>
              <Input placeholder="123" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Coupon</Label>
            <Input placeholder="Enter coupon code" />
          </div>
          <Button className="w-full">
            <Check className="h-4 w-4 mr-2" />
            Confirm
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

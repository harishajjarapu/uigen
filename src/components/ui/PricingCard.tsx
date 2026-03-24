import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "$9",
    period: "/month",
    description: "Perfect for individuals and small projects.",
    features: ["5 projects", "10GB storage", "Basic analytics", "Email support"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Best for growing teams and businesses.",
    features: [
      "Unlimited projects",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "Custom domain",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For large organizations with advanced needs.",
    features: [
      "Unlimited everything",
      "1TB storage",
      "Custom analytics",
      "24/7 dedicated support",
      "SSO & SAML",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export function PricingCard() {
  return (
    <div className="py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-neutral-900 mb-3">Simple, Transparent Pricing</h2>
        <p className="text-neutral-500 text-lg">Choose the plan that works best for you.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-2xl border p-8 flex flex-col gap-6 shadow-sm transition-shadow hover:shadow-md ${
              tier.highlighted
                ? "border-blue-500 bg-blue-600 text-white shadow-blue-200"
                : "border-neutral-200 bg-white text-neutral-900"
            }`}
          >
            <div>
              <h3 className={`text-lg font-semibold mb-1 ${tier.highlighted ? "text-white" : "text-neutral-900"}`}>
                {tier.name}
              </h3>
              <p className={`text-sm ${tier.highlighted ? "text-blue-100" : "text-neutral-500"}`}>
                {tier.description}
              </p>
            </div>

            <div className="flex items-end gap-1">
              <span className={`text-4xl font-bold ${tier.highlighted ? "text-white" : "text-neutral-900"}`}>
                {tier.price}
              </span>
              <span className={`text-sm mb-1 ${tier.highlighted ? "text-blue-100" : "text-neutral-500"}`}>
                {tier.period}
              </span>
            </div>

            <ul className="flex flex-col gap-2 flex-1">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <span className={`text-lg leading-none ${tier.highlighted ? "text-blue-200" : "text-blue-500"}`}>
                    ✓
                  </span>
                  <span className={tier.highlighted ? "text-blue-50" : "text-neutral-600"}>{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              className={`w-full mt-2 ${
                tier.highlighted
                  ? "bg-white text-blue-600 hover:bg-blue-50"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {tier.cta}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

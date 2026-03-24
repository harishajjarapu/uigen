import { Navbar } from "@/components/ui/Navbar";
import { PricingCard } from "@/components/ui/PricingCard";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <PricingCard />
    </div>
  );
}

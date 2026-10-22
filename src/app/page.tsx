import { FuelEstimate } from "@/components/FuelEstimate";
import { Hero } from "@/components/Hero";
import { HiluxDetails } from "@/components/HiluxDetails";
import { OwnershipClose } from "@/components/OwnershipClose";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <HiluxDetails />
      <FuelEstimate />
      <OwnershipClose />
    </main>
  );
}

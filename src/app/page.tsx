import { Arrival } from "@/components/Arrival";
import { Finale } from "@/components/Finale";
import { FuelRoad } from "@/components/FuelRoad";
import { GradePicker } from "@/components/GradePicker";
import { Journeys } from "@/components/Journeys";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <main id="main">
        <Arrival />
        <Journeys />
        <GradePicker />
        <FuelRoad />
        <Finale />
      </main>
    </>
  );
}

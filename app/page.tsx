import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import RealEstateReel from "@/components/RealEstateReel";
import LaunchJourney from "@/components/LaunchJourney";
import DubaiBand from "@/components/DubaiBand";
import Explore from "@/components/Explore";
import CtaBand from "@/components/CtaBand";

// Title and description come from app/layout.tsx
export const metadata: Metadata = { alternates: { canonical: "/" } };

// Home: the promise and the numbers, then real estate (our main audience) told in three moving pictures:
// a skyline of launch ads, a tower that rises with the launch stages, and the Vadodara-to-Dubai line.
// The chapter hub and a short call to action close it.
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <RealEstateReel />
      <LaunchJourney />
      <DubaiBand />
      <Explore />
      <CtaBand />
    </>
  );
}

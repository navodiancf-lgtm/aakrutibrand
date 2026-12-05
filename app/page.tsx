import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Explore from "@/components/Explore";
import CtaBand from "@/components/CtaBand";

// Home is short on purpose: the promise, the numbers, and a door to every chapter.
export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Explore />
      <CtaBand />
    </>
  );
}

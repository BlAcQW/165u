import Hero from "@/components/Hero";
import Insights from "@/components/Insights";
import { Intro, FeaturedWork, Spotlight, Expertise, Features, CtaBand } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Insights />
      <FeaturedWork />
      <Spotlight />
      <Expertise />
      <Features />
      <CtaBand />
    </>
  );
}

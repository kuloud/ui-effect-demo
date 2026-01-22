import Hero from "@/components/sections/Hero";

import HeroBg from "@/app/components/HeroBg";
import Blackboard from "@/components/sections/Blackboard";
import CTA from "@/components/sections/CTA";
import Features from "@/components/sections/Features";
import Intro from "@/components/sections/Intro";

import "./style.css";

export default function HomePage() {
  return (
    <div className="relative">
      <div className="absolute top-0 right-0 left-0 -z-10">
        <HeroBg />
      </div>
      <div className="mx-auto flex max-w-360 flex-col px-4 lg:px-20">
        <Hero />
        <div className="dashed-border-4-4 flex flex-col gap-y-10">
          <Blackboard />
          <Intro />
          <Features />
          <CTA />
        </div>
      </div>
    </div>
  );
}

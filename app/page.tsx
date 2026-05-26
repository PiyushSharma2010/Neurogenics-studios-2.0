import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { AiSolutions } from "@/components/sections/ai-solutions";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Services />
      <AiSolutions />
      <Projects />
      <Process />
      <Testimonials />
      <CTA />
    </div>
  );
}

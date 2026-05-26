"use client";

import { Reveal } from "@/components/animations/reveal";

const STEPS = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We deep dive into your business logic, technical requirements, and strategic goals to architect a scalable roadmap.",
  },
  {
    number: "02",
    title: "System Architecture",
    description: "Our engineers design the database schema, API contracts, and infrastructure topology to ensure enterprise-grade scalability.",
  },
  {
    number: "03",
    title: "Development & AI Integration",
    description: "We execute the build using modern frameworks and custom AI models, moving in rapid, iterative sprints with absolute transparency.",
  },
  {
    number: "04",
    title: "Optimization & Delivery",
    description: "Rigorous QA, performance profiling, and Lighthouse optimization before a seamless, zero-downtime deployment.",
  },
];

export function Process() {
  return (
    <section className="relative py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-24">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">Methodology.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              A precise, engineering-first approach to delivering complex digital products on time, every time.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          
          {/* Animated glowing line overlay */}
          <div className="absolute left-4 md:left-1/2 top-0 h-1/3 w-[2px] bg-gradient-to-b from-transparent via-primary to-transparent md:-translate-x-1/2 opacity-50 blur-[1px]" />

          <div className="flex flex-col gap-12 md:gap-24">
            {STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={idx} delay={0.1 * idx} direction={isEven ? "right" : "left"}>
                  <div className={`relative flex flex-col md:flex-row items-start ${isEven ? "md:flex-row-reverse" : ""} gap-8 md:gap-16`}>
                    
                    {/* Node */}
                    <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary -translate-x-[15px] md:-translate-x-1/2 mt-1 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>

                    {/* Content */}
                    <div className={`pl-12 md:pl-0 md:w-1/2 ${isEven ? "md:text-left md:pr-16" : "md:text-right md:pl-16"}`}>
                      <div className="inline-block px-3 py-1 mb-4 rounded-full bg-secondary text-primary font-mono text-sm font-bold">
                        Phase {step.number}
                      </div>
                      <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

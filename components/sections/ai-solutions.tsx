"use client";

import { Bot, BrainCircuit, Network } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";

const SOLUTIONS = [
  {
    title: "Autonomous Agents",
    description: "Deploy intelligent agents that can reason, plan, and execute complex workflows without human intervention. From customer support to internal operations.",
    icon: Bot,
    color: "from-blue-500/20 to-indigo-500/20",
    border: "border-blue-500/20",
  },
  {
    title: "RAG & Knowledge Engines",
    description: "Chat with your proprietary data. We build secure Retrieval-Augmented Generation pipelines that ground AI models in your enterprise knowledge base.",
    icon: Network,
    color: "from-violet-500/20 to-purple-500/20",
    border: "border-violet-500/20",
  },
  {
    title: "Predictive Intelligence",
    description: "Leverage advanced machine learning to forecast trends, optimize logistics, and make data-driven decisions faster than the competition.",
    icon: BrainCircuit,
    color: "from-indigo-500/20 to-blue-500/20",
    border: "border-indigo-500/20",
  },
];

export function AiSolutions() {
  return (
    <section id="solutions" className="relative py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-8">
          
          {/* Sticky Left Column */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 lg:h-[calc(100vh-10rem)]">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border border-border mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium">Core Capabilities</span>
              </div>
            </Reveal>
            
            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Intelligence, <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
                  operationalized.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We do not just integrate APIs; we build custom AI infrastructure designed to scale with your business logic. 
                Experience unprecedented automation and insight.
              </p>
            </Reveal>
          </div>

          {/* Scrolling Right Column */}
          <div className="lg:w-2/3 flex flex-col gap-8 lg:pl-16">
            {SOLUTIONS.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <Reveal key={idx} direction="up" delay={0.1}>
                  <div className={`p-8 md:p-12 rounded-3xl glass border ${solution.border} bg-gradient-to-br ${solution.color} transition-all hover:scale-[1.02] duration-500`}>
                    <div className="w-14 h-14 rounded-2xl bg-background/50 flex items-center justify-center mb-8 border border-white/10 shadow-lg backdrop-blur-md">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{solution.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                      {solution.description}
                    </p>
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

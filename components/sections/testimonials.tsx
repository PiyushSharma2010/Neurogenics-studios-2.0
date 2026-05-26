"use client";

import { Reveal } from "@/components/animations/reveal";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Neurogenics didn't just build a website; they architected an entire digital ecosystem that transformed our operations.",
    author: "Sarah Jenkins",
    role: "CTO, Vanguard Tech",
  },
  {
    quote: "The AI integrations they delivered reduced our customer support latency by 80%. Absolute engineering elite.",
    author: "Marcus Chen",
    role: "Founder, Elevate AI",
  },
  {
    quote: "Finding an agency that understands both beautiful UI and complex backend systems is rare. They nailed both perfectly.",
    author: "Elena Rodriguez",
    role: "VP of Product, FinEdge",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 bg-secondary/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Client <span className="text-primary">Perspectives.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <Reveal key={idx} delay={idx * 0.15} direction="up">
              <div className="relative p-8 md:p-10 rounded-2xl bg-background border border-border shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
                <Quote className="w-10 h-10 text-primary/20 mb-6 absolute top-8 left-8" />
                <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed mb-8 relative z-10 pt-4">
                  "{testimonial.quote}"
                </p>
                <div className="mt-auto">
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { MonitorSmartphone, Code2, Cpu, LineChart, ShieldCheck, Zap } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Stagger, StaggerItem } from "@/components/animations/stagger";

const SERVICES = [
  {
    icon: MonitorSmartphone,
    title: "Digital Experiences",
    description: "Immersive, high-performance web applications built with modern frameworks and cinematic animations.",
  },
  {
    icon: Cpu,
    title: "AI Integration",
    description: "Seamlessly embed LLMs, computer vision, and machine learning models into your existing products.",
  },
  {
    icon: Code2,
    title: "Custom Architecture",
    description: "Scalable, secure, and robust backend systems designed to handle enterprise-level traffic and data.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Comprehensive audits and re-engineering to achieve sub-second load times and flawless Lighthouse scores.",
  },
  {
    icon: LineChart,
    title: "Data Strategy",
    description: "Transform raw data into actionable insights with custom analytics pipelines and intelligent dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description: "Military-grade encryption and security compliance tailored for next-generation digital platforms.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Engineering <span className="text-primary">excellence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We provide end-to-end development services, bridging the gap between stunning visual design and robust, AI-powered engineering.
            </p>
          </Reveal>
        </div>

        <Stagger staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={index}>
                  <div className="group relative h-full p-8 rounded-2xl glass transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)] overflow-hidden">
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-6 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed flex-grow">
                        {service.description}
                      </p>
                      
                      <div className="mt-8 overflow-hidden h-0 group-hover:h-6 transition-all duration-300">
                        <span className="text-primary font-medium text-sm inline-flex items-center gap-1 cursor-pointer">
                          Learn more <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 delay-100">→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </Stagger>
      </div>
    </section>
  );
}

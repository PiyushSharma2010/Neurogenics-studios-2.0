"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import Link from "next/link";

const PROJECTS = [
  {
    id: "proj-1",
    title: "Aura Intelligence",
    category: "AI Dashboard & Platform",
    description: "A comprehensive predictive analytics dashboard processing millions of data points in real-time, featuring a natural language interface.",
    image: "bg-gradient-to-br from-indigo-900 to-slate-900", // Placeholder for actual image
    tags: ["Next.js", "Python", "TensorFlow"],
    link: "#",
  },
  {
    id: "proj-2",
    title: "FinEdge App",
    category: "Fintech Mobile & Web",
    description: "An ultra-fast decentralized trading interface built for institutional investors, achieving 50ms latency globally.",
    image: "bg-gradient-to-tr from-violet-900 to-zinc-900", // Placeholder for actual image
    tags: ["React Native", "Supabase", "Go"],
    link: "#",
  },
];

export function Projects() {
  return (
    <section id="work" className="relative py-32 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Featured <span className="text-primary">Projects.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A selection of our most complex engineering challenges and premium digital experiences.
              </p>
            </Reveal>
          </div>
          
          <Reveal delay={0.2}>
            <Link 
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:bg-secondary transition-colors font-medium"
            >
              View full archive
            </Link>
          </Reveal>
        </div>

        <div className="flex flex-col gap-12 md:gap-24">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <Reveal key={project.id} delay={0.1} direction="up">
                <div className={`group flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center`}>
                  
                  {/* Image/Visual Container */}
                  <div className="w-full md:w-3/5 aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden relative">
                    <div className={`absolute inset-0 ${project.image} transition-transform duration-700 group-hover:scale-105`} />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    
                    {/* Placeholder content since we don't have images */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-white/30 font-mono text-sm tracking-widest uppercase">{project.title} Preview</span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="w-full md:w-2/5 flex flex-col items-start">
                    <p className="text-primary font-medium mb-3">{project.category}</p>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">{project.title}</h3>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-10">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 rounded-md bg-secondary text-secondary-foreground text-sm font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link 
                      href={project.link}
                      className="inline-flex items-center gap-2 pb-1 border-b-2 border-transparent hover:border-primary text-foreground hover:text-primary transition-all font-semibold"
                    >
                      View Case Study
                      <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>

                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

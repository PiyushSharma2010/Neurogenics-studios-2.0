"use client";

import { Reveal } from "@/components/animations/reveal";
import { ArrowRight, Trophy, Users, Zap } from "lucide-react";
import { BorderGlow } from "@/components/ui/border-glow";

export function About() {
  return (
    <section id="about" className="relative py-32 bg-secondary/10 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <Reveal direction="right">
              <div className="relative aspect-square md:aspect-[4/3] lg:aspect-[3/4] rounded-3xl overflow-hidden glass border border-white/10 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-violet-500/20" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-white/20 font-mono text-sm tracking-widest uppercase">Agency Visualization</span>
                </div>
              </div>
            </Reveal>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-violet-500/20 rounded-full blur-[80px] -z-10" />
          </div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-white/5 mb-6">
                <span className="text-sm font-medium text-secondary-foreground">
                  Who we are
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Engineering <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
                  the impossible.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Neurogenics Studios is a collective of elite software engineers, AI researchers, and digital designers. We don't just build websites; we architect scalable digital ecosystems that redefine industry standards and drive exponential growth.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <Reveal delay={0.3}>
                <BorderGlow
                  edgeSensitivity={25}
                  glowColor="270 80 80"
                  backgroundColor="rgba(255,255,255,0.02)"
                  borderRadius={24}
                  glowRadius={30}
                  glowIntensity={0.6}
                  colors={['#8b5cf6', '#06b6d4', '#6366f1']}
                  className="h-full group"
                  style={{ backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="flex flex-col gap-2 p-6 h-full relative z-10">
                    <Trophy className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-bold text-lg">Award-Winning</h4>
                    <p className="text-muted-foreground text-sm">Recognized for excellence in UI/UX and system architecture.</p>
                  </div>
                </BorderGlow>
              </Reveal>
              <Reveal delay={0.4}>
                <BorderGlow
                  edgeSensitivity={25}
                  glowColor="190 80 80"
                  backgroundColor="rgba(255,255,255,0.02)"
                  borderRadius={24}
                  glowRadius={30}
                  glowIntensity={0.6}
                  colors={['#06b6d4', '#3b82f6', '#8b5cf6']}
                  className="h-full group"
                  style={{ backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="flex flex-col gap-2 p-6 h-full relative z-10">
                    <Users className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-bold text-lg">Elite Talent</h4>
                    <p className="text-muted-foreground text-sm">A globally distributed team of senior engineers and creatives.</p>
                  </div>
                </BorderGlow>
              </Reveal>
            </div>
            
            <Reveal delay={0.5}>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4"
              >
                Join our mission <ArrowRight className="w-4 h-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FluidBackground } from "@/components/ui/fluid-background";
import { HolographicLaptop, FloatingIcon } from "@/components/sections/holographic-laptop";
import { Code2 } from "lucide-react";
import { useLoading } from "../providers/loading-provider";

export function Hero() {
  const { isBloomFinished } = useLoading();

  return (
    <section className="relative h-screen min-h-[600px] max-h-[1200px] flex items-center overflow-hidden bg-[#030014]">
      
      {/* ── LAYER 1: LiquidEther Fluid Background ── */}
      <FluidBackground />

      {/* ── LAYER 2: Holographic Laptop (positioned right) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-end">
        <div className="relative w-full lg:w-[60vw] max-w-[900px] h-full flex items-center justify-center lg:justify-end pr-[4vw] pointer-events-auto">
          <HolographicLaptop />
        </div>
      </div>

      {/* ── LAYER 3: Glow Overlay (ambient lighting around the N) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isBloomFinished ? 1 : 0 }}
        transition={{ duration: 3, delay: 0.5, ease: "easeOut" }}
        className="absolute inset-0 z-10 pointer-events-none"
      >
        {/* Right-side ambient glow matching the N position */}
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[40vw] h-[70vh] bg-violet-600/10 blur-[120px] rounded-full" />
        <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[25vw] h-[50vh] bg-indigo-500/8 blur-[80px] rounded-full" />
      </motion.div>

      {/* ── LAYER 4: Typography Content (left-aligned) ── */}
      <div className="relative z-20 w-full h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="w-full max-w-[560px] xl:max-w-[620px] flex flex-col items-start mt-20 md:mt-0 relative">
            
            {/* HTML Tag Icon floating in front of text */}
            <div className="absolute top-[20%] right-[25%] z-30 pointer-events-none hidden md:block">
              <FloatingIcon icon={<Code2 size={30} />} color="text-green-400" bg="bg-green-500/10" border="border-green-500/40" x={0} y={0} delay={0} />
            </div>

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              animate={{
                opacity: isBloomFinished ? 1 : 0,
                y: isBloomFinished ? 0 : 15,
                filter: isBloomFinished ? "blur(0px)" : "blur(8px)",
              }}
              transition={{ duration: 1.2, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 text-[10px] md:text-xs font-medium tracking-[0.25em] text-violet-400/90 uppercase"
            >
              Digital Experiences, Engineered to Inspire
            </motion.p>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
              animate={{
                opacity: isBloomFinished ? 1 : 0,
                y: isBloomFinished ? 0 : 20,
                filter: isBloomFinished ? "blur(0px)" : "blur(12px)",
              }}
              transition={{ duration: 1.5, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-bold tracking-tight leading-[1.05] mb-4 uppercase"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)" }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-emerald-400">
                NEUROGENICS
              </span>
              <br />
              <span className="text-white">
                STUDIOS
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              animate={{
                opacity: isBloomFinished ? 1 : 0,
                y: isBloomFinished ? 0 : 15,
                filter: isBloomFinished ? "blur(0px)" : "blur(8px)",
              }}
              transition={{ duration: 1.5, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm md:text-lg text-white/60 mb-10 tracking-[0.2em] font-medium uppercase"
            >
              Crafting future realities.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{
                opacity: isBloomFinished ? 1 : 0,
                y: isBloomFinished ? 0 : 10,
                filter: isBloomFinished ? "blur(0px)" : "blur(8px)",
              }}
              transition={{ duration: 1.2, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="#work"
                className="group inline-flex items-center justify-center px-8 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-xs md:text-sm font-semibold text-white tracking-[0.1em] hover:bg-white/10 hover:border-white/30 transition-all duration-300 uppercase shadow-[0_0_20px_rgba(255,255,255,0.05)]"
              >
                Discover our work
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

    </section>
  );
}

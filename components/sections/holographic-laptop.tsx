"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, ReactNode } from "react";
import { Code2, User, MousePointer2, Zap, MessageSquare } from "lucide-react";
import { EnergyRing } from "@/components/ui/energy-ring";

export function HolographicLaptop() {
  const [mounted, setMounted] = useState(false);

  // Mouse tracking setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 200, mass: 1.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Base cinematic angles: Laptop is angled to the left and tilted slightly down
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-35, -15]); // base -25deg
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [20, 0]);    // base 10deg

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div 
      className="relative w-full h-[600px] flex items-center justify-center"
      // Removed transformStyle: "preserve-3d" here to ENFORCE strict Z-index stacking between layers
      style={{ perspective: "1500px" }}
    >
      
      {/* ========================================================
          LAYER 1: ENERGY RING (Z-0)
          STRICTLY BEHIND THE LAPTOP
          ======================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <EnergyRing />
      </div>


      {/* ========================================================
          LAYER 2: MAIN LAPTOP 3D CONTAINER (Z-10)
          MIDDLE LAYER
          ======================================================== */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-[380px] md:w-[500px] h-[300px] md:h-[390px]"
        >
          
          {/* === LAPTOP SCREEN === */}
          {[...Array(6)].map((_, i) => (
            <div 
              key={`screen-layer-${i}`}
              className={`absolute inset-x-0 top-0 h-[250px] md:h-[340px] rounded-t-3xl rounded-b-lg border overflow-hidden`}
              style={{
                transform: `translateZ(${-i * 2}px)`,
                borderWidth: i === 0 ? "1.5px" : "1px",
                borderColor: i === 0
                  ? "rgba(255,255,255,0.35)"
                  : `rgba(255,255,255,${0.08 - i * 0.01})`,
                background: i === 0
                  ? "rgba(12, 10, 30, 0.35)"
                  : i === 5
                  ? "rgba(5, 4, 15, 0.85)"
                  : `rgba(8, 6, 20, ${0.5 + i * 0.08})`,
                backdropFilter: i === 0 ? "blur(40px) saturate(180%)" : i < 3 ? "blur(20px)" : "none",
                WebkitBackdropFilter: i === 0 ? "blur(40px) saturate(180%)" : i < 3 ? "blur(20px)" : "none",
                boxShadow: i === 0
                  ? "0 0 60px rgba(139, 92, 246, 0.4), 0 0 120px rgba(6, 182, 212, 0.15), inset 0 1px 0 rgba(255,255,255,0.25), inset 0 -1px 0 rgba(255,255,255,0.05)"
                  : "none",
                transformStyle: "preserve-3d"
              }}
            >
              {i === 0 && (
                <>
                  {/* Top edge highlight - glass rim light */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  {/* Left edge gloss */}
                  <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-white/30 via-white/10 to-transparent" />
                  {/* Corner glow */}
                  <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-tl-3xl pointer-events-none" />
                  {/* Iridescent shimmer sweep */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

                  <div className="absolute inset-[4px] rounded-t-[20px] rounded-b-md border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
                    {/* Screen Content - Floating UI Panels */}
                    <div className="relative w-full h-full p-6 flex gap-4 items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
                      
                      {/* About Us Panel */}
                      <motion.div 
                        className="w-[155px] h-[200px] rounded-2xl border border-white/20 bg-white/[0.06] backdrop-blur-2xl p-4 flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.2)] relative pointer-events-auto"
                        style={{ transform: "translateZ(40px)" }}
                        animate={{ y: [-3, 3, -3] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl pointer-events-none" />
                        <h3 className="text-white font-semibold text-sm mb-2 relative z-10">About Us</h3>
                        <div className="w-full h-[1px] bg-white/20 mb-3 relative z-10" />
                        <p className="text-white/55 text-[9px] leading-relaxed relative z-10">
                          We are a premium digital agency engineering impossible cinematic experiences. 
                          Leveraging advanced glassmorphism and 3D web technologies to build the future.
                        </p>
                        <div className="mt-auto relative z-10">
                          <div className="px-3 py-1 rounded-lg border border-white/20 text-white text-[9px] text-center w-max bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                            Learn more
                          </div>
                        </div>
                      </motion.div>

                      {/* Coding Panel */}
                      <motion.div 
                        className="w-[155px] h-[200px] rounded-2xl border border-cyan-400/30 bg-cyan-950/20 backdrop-blur-2xl p-4 flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(34,211,238,0.2),_0_0_20px_rgba(6,182,212,0.1)] relative pointer-events-auto"
                        style={{ transform: "translateZ(60px)" }}
                        animate={{ y: [3, -3, 3] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/8 to-transparent rounded-2xl pointer-events-none" />
                        <h3 className="text-cyan-300 font-semibold text-sm mb-2 relative z-10">Coding</h3>
                        <div className="w-full h-[1px] bg-cyan-500/30 mb-3 relative z-10" />
                        <ul className="space-y-2 text-cyan-100/65 text-[9px] relative z-10">
                          <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" /> React Ecosystem</li>
                          <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" /> Cinematic Animations</li>
                          <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" /> WebGL & Shaders</li>
                          <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" /> Enterprise Scale</li>
                        </ul>
                        <div className="mt-auto relative z-10">
                          <div className="px-3 py-1 rounded-lg border border-cyan-400/30 text-cyan-200 text-[9px] text-center w-max bg-cyan-500/15 hover:bg-cyan-500/25 transition-colors cursor-pointer">
                            Learn more
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}

          {/* === LAPTOP BASE (KEYBOARD AREA) === */}
          <div 
            className="absolute inset-x-0 top-[250px] md:top-[340px] h-[260px] md:h-[310px]"
            style={{
              transformOrigin: "top center",
              transform: "rotateX(75deg) translateZ(0px)", // Hinged exactly at bottom of screen
              transformStyle: "preserve-3d"
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div 
                key={`base-layer-${i}`}
                className={`absolute inset-0 rounded-b-3xl border`}
                style={{
                  transform: `translateZ(${-i * 3}px)`,
                  borderColor: i === 0 ? "rgba(255,255,255,0.25)" : `rgba(255,255,255,${0.08 - i * 0.01})`,
                  background: i === 0
                    ? "rgba(10, 8, 25, 0.45)"
                    : i === 5
                    ? "rgba(4, 3, 12, 0.92)"
                    : `rgba(6, 5, 18, ${0.6 + i * 0.07})`,
                  backdropFilter: i === 0 ? "blur(40px) saturate(160%)" : i < 2 ? "blur(20px)" : "none",
                  WebkitBackdropFilter: i === 0 ? "blur(40px) saturate(160%)" : i < 2 ? "blur(20px)" : "none",
                  boxShadow: i === 0
                    ? "0 -30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 0 40px rgba(139, 92, 246, 0.1)"
                    : "none",
                  transformStyle: "preserve-3d"
                }}
              >
                {i === 0 && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/70 to-transparent shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
                    
                    <div 
                      className="absolute top-8 left-1/2 -translate-x-1/2 w-[85%] h-[120px] rounded-lg border border-white/20 bg-black/80 p-2 flex flex-col gap-1 shadow-[inset_0_0_30px_rgba(6,182,212,0.15),_0_5px_20px_rgba(0,0,0,0.7)]"
                      style={{ transform: "translateZ(1px)" }} 
                    >
                      {[...Array(5)].map((_, r) => (
                        <div key={r} className="flex gap-1 w-full flex-1">
                          {[...Array(12)].map((_, k) => (
                            <div 
                              key={k} 
                              className="flex-1 rounded-[2px] bg-white/[0.08] border border-white/10 shadow-[0_1px_1px_rgba(0,0,0,0.9)] relative overflow-hidden"
                            >
                              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.2] to-transparent opacity-60" />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    
                    <div 
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[30%] h-[60px] rounded-lg border border-white/20 bg-black/60 shadow-[inset_0_0_20px_rgba(255,255,255,0.08),_0_2px_15px_rgba(0,0,0,0.9)]"
                      style={{ transform: "translateZ(1px)" }}
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>


      {/* ========================================================
          LAYER 3: FLOATING ICONS & CURSOR (Z-20)
          STRICTLY IN FRONT OF THE LAPTOP, ON THE OUTER SIDES
          ======================================================== */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
        
        {/* === STYLIZED 3D CURSOR === */}
        {/* Placed definitively IN FRONT of the laptop */}
        <motion.div
          className="absolute top-[65%] left-[55%] text-white/90 drop-shadow-[0_0_30px_rgba(255,255,255,1)] pointer-events-none"
          style={{ transform: "rotate(-15deg)" }} // No Z-transform needed, it renders on top due to z-index
          animate={{ x: [-15, 15, -15], y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <MousePointer2 size={65} strokeWidth={1.5} fill="rgba(255,255,255,0.8)" />
        </motion.div>

        {/* === STATIC HOVERING ICONS (Outer sides) === */}
        {/* Guaranteed to NEVER intersect the laptop */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Placed exclusively on the left and right sides */}
          <FloatingIcon icon={<User size={24} />} color="text-violet-400" bg="bg-violet-500/10" border="border-violet-500/40" x={450} y={150} delay={1} />
          <FloatingIcon icon={<Zap size={24} />} color="text-cyan-400" bg="bg-cyan-500/10" border="border-cyan-500/40" x={-450} y={200} delay={2} />
          <FloatingIcon icon={<MessageSquare size={24} />} color="text-fuchsia-400" bg="bg-fuchsia-500/10" border="border-fuchsia-500/40" x={420} y={-150} delay={3} />
        </div>

      </div>

    </div>
  );
}

// Helper for floating glass icons
export function FloatingIcon({ 
  icon, color, bg, border, x, y, delay 
}: { 
  icon: ReactNode, color: string, bg: string, border: string, x: number, y: number, delay: number 
}) {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 flex items-center justify-center w-14 h-14"
      style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
    >
      <motion.div
        className={`flex items-center justify-center w-full h-full rounded-2xl border ${border} ${bg} backdrop-blur-xl ${color} shadow-[0_0_40px_rgba(255,255,255,0.2)] pointer-events-auto cursor-default hover:bg-white/5 transition-colors`}
        animate={{ 
          y: [-15, 15, -15],
          rotateZ: [-5, 5, -5]
        }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay: delay }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-2xl pointer-events-none" />
        {icon}
      </motion.div>
    </motion.div>
  );
}

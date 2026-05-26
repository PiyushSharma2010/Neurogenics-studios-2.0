"use client";

import { motion } from "framer-motion";
import { useLoading } from "../providers/loading-provider";
import LiquidEther from "./LiquidEther";

// Deep cinematic tones matching the reference:
const CINEMATIC_COLORS = [
  "#0a0520", // ultra dark blue/purple
  "#1d0b4a", // deep violet
  "#311880", // vibrant indigo
  "#5c3fd6", // bright electric purple
  "#39b5ff", // holographic cyan/blue
];

export function FluidBackground() {
  const { isBloomFinished } = useLoading();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isBloomFinished ? 1 : 0 }}
      transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 z-0 pointer-events-none"
    >
      {/* 
        PRIMARY: LiquidEther WebGL Fluid Simulation 
        This is now the pure background, no heavy black overlays blocking it.
      */}
      <div className="absolute inset-0">
        <LiquidEther
          colors={CINEMATIC_COLORS}
          mouseForce={12}         
          cursorSize={200}        
          isViscous={true}        
          viscous={60}            // Very smooth, thick cinematic flow
          iterationsViscous={20}  
          iterationsPoisson={24}  
          resolution={0.6}        // Higher resolution for better visual quality
          dt={0.012}              
          BFECC={true}            
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.3}         // Smooth elegant background motion
          autoIntensity={1.5}     
          takeoverDuration={0.4}  
          autoResumeDelay={2000}  
          autoRampDuration={1.5}  
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Extremely subtle edge vignette just to frame the scene, NOT blocking the fluid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_60%,rgba(3,0,20,0.4)_100%)] pointer-events-none" />
      
    </motion.div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Crosshair, Satellite } from "lucide-react";

export default function Aerospace() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  return (
    <main className="min-h-screen relative font-mono text-white selection:bg-[#ff4500] selection:text-white">
      <div className="noise-overlay" />
      <div className="fixed inset-0 grid-bg -z-10" />

      {/* Header */}
      <header className="fixed top-0 w-full p-6 flex justify-between items-center mix-blend-difference z-40 border-b border-white/10">
        <div className="font-bold tracking-tighter text-2xl flex items-center gap-2">
          <Satellite className="text-[#ff4500]" /> ORBITAL<span className="text-white/50">LOGISTICS</span>
        </div>
        <div className="text-xs uppercase tracking-widest text-[#ff4500]">
          [ SYS.STATUS: NOMINAL ]
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-6 md:px-24 pt-24 relative overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
            alt="Earth from orbit"
            className="w-full h-full object-cover opacity-30 grayscale contrast-150"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
        </motion.div>

        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter mb-8">
              Gravity is <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4500] to-yellow-500">Optional</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl md:text-2xl text-white/60 max-w-2xl"
          >
            Pioneering autonomous payload delivery for Low Earth Orbit. Next-generation propulsion systems for a multi-planetary economy.
          </motion.p>
        </div>
      </section>

      {/* Engineering Specs */}
      <section className="py-32 px-6 md:px-24 border-t border-white/10 bg-[#050505] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
              <Crosshair className="text-[#ff4500]" /> SYSTEM_SPECS
            </h2>
            <div className="space-y-6">
              {[
                { label: "Propulsion", val: "Plasma Ion Thruster V4" },
                { label: "Payload Capacity", val: "12,500 KG to LEO" },
                { label: "AI Nav", val: "Quantum Heuristic Mapping" }
              ].map((spec, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group flex justify-between items-center py-4 border-b border-white/10 hover:border-[#ff4500] transition-colors"
                >
                  <span className="text-white/50 group-hover:text-white transition-colors">{spec.label}</span>
                  <span className="font-bold text-right group-hover:text-[#ff4500] transition-colors">{spec.val}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative group overflow-hidden border border-white/10 bg-white/5 p-8 flex items-center justify-center min-h-[400px]">
             <div className="absolute inset-0 bg-[#ff4500]/5 group-hover:bg-[#ff4500]/10 transition-colors" />
             <img 
               src="https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800&auto=format&fit=crop"
               alt="Engine Blueprint"
               className="object-cover opacity-40 mix-blend-screen group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute bottom-4 right-4 text-[#ff4500] flex items-center gap-2">
                INITIATE LAUNCH <ArrowUpRight />
             </div>
          </div>
        </div>
      </section>

    </main>
  );
}

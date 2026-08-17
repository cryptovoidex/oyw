"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Play, ArrowRight } from "lucide-react";

export function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative w-full min-h-[110svh] bg-[#050505] flex flex-col items-center overflow-hidden pt-44 pb-20 font-sans">
      
      {/* 
        PREMIUM MESH BACKGROUND:
        - Base radial dark gradient for deep contrast.
        - Primary emerald bloom at the top.
        - Subtle teal and deep emerald corner blooms for asymmetric depth.
      */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#022418_0%,#030303_100%)] pointer-events-none" />
      
      {/* The main bright center glow (Ultra Soft Bloom) */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[120vw] max-w-[1200px] h-[800px] bg-emerald-500/15 blur-[200px] pointer-events-none mix-blend-screen" />
      
      {/* Subtle secondary glows for depth (Breaking up the solid green) */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] max-w-[800px] h-[800px] bg-teal-900/10 blur-[150px] pointer-events-none rounded-full mix-blend-screen" />
      <div className="absolute top-[20%] right-[-10%] w-[50vw] max-w-[600px] h-[600px] bg-emerald-950/20 blur-[150px] pointer-events-none rounded-full" />
      
      {/* Concentric rings (Extremely subtle) */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-emerald-500/[0.04] pointer-events-none" />
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-emerald-500/[0.03] pointer-events-none" />
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[1300px] rounded-full border border-emerald-500/[0.02] pointer-events-none" />
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1900px] h-[1900px] rounded-full border border-emerald-500/[0.01] pointer-events-none" />

      {/* Noise Overlay */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* === TOP TEXT === */}
        <div className="flex flex-col items-center text-center w-full mt-4 md:mt-6 mb-12">
          
          {/* Overline - Exact match from image */}
          <h3 className="text-[10px] md:text-xs font-bold text-[#34d399] tracking-[0.25em] uppercase mb-4 drop-shadow-sm">
            SERVICE FOUNDERS & INFO ENTREPRENEURS
          </h3>

          {/* Headline - Short and Punchy */}
          <h1 className="text-5xl sm:text-6xl md:text-[5.5rem] lg:text-[6rem] font-bold tracking-tight text-white leading-[0.95] mb-6 max-w-[800px] drop-shadow-sm text-balance">
            We build your site.<br/>We run your ads.
          </h1>

          {/* Short Bio - Premium & Subtle */}
          <p className="text-base sm:text-lg md:text-xl text-white/60 font-medium leading-relaxed max-w-2xl mb-10 text-balance">
            We partner with ambitious founders to engineer high-converting web platforms and execute data-driven growth.
          </p>

          {/* Pill Button - Exact match from image (simple white pill with green arrow icon) */}
          <button className="flex items-center gap-3 rounded-full bg-white p-1 pr-5 shadow-xl transition-transform duration-300 hover:scale-105 active:scale-95">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#059669]">
              <ArrowRight className="h-4 w-4 text-white" strokeWidth={3} />
            </div>
            <span className="text-xs md:text-[13px] font-semibold text-black tracking-tight">
              Start Your Project
            </span>
          </button>
        </div>

        {/* === VIDEO CONTAINER === */}
        <div className="w-full flex justify-center px-4 md:px-0 mt-4">
          <div className="w-full max-w-[1000px] aspect-[16/10] md:aspect-[21/11] rounded-[2rem] overflow-hidden relative shadow-[0_20px_80px_rgba(4,47,30,0.4)] bg-[#050505] border border-white/10">
            
            {isVideoPlaying ? (
              <iframe 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&loop=1" 
                title="Cinematic Reel"
                className="w-full h-full object-cover scale-[1.02]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            ) : (
              <div 
                className="relative w-full h-full cursor-pointer flex items-center justify-center group overflow-hidden"
                onClick={() => setIsVideoPlaying(true)}
              >
                {/* Fallback Poster Background */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#021810] via-[#050505] to-[#050505]" />
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
                
                {/* Exact Play Button Replica */}
                <div className="relative z-20 flex items-center justify-center">
                  {/* Outer Frosted Ring */}
                  <div className="absolute w-32 h-32 md:w-44 md:h-44 rounded-full bg-[#050505]/10 backdrop-blur-[2px] transition-transform duration-700 group-hover:scale-105 border border-white/5" />
                  
                  {/* Inner Frosted Ring */}
                  <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#050505]/20 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 border border-white/10" />
                  
                  {/* Solid White Center Button */}
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-95">
                    <Play className="w-5 h-5 md:w-6 md:h-6 text-black ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}


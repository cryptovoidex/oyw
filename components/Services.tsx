"use client";

import { ArrowUpRight, BarChart3, BellRing, CheckCircle2, LineChart, Search, Sparkles, Zap } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="w-full bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 mt-10">
          <h3 className="text-[10px] md:text-xs font-bold text-zinc-500 tracking-[0.25em] uppercase mb-6">
            WHY CHOOSE ONLYYOURWORK
          </h3>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-[1.1] text-balance">
            Websites that convert & ads that deliver <span className="font-serif italic font-normal text-zinc-400">explosive growth</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
          
          {/* Card 1: Top Left (7 cols) */}
          <div className="md:col-span-7 bg-[#0a0a0a] rounded-[2rem] border border-white/5 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/20 transition-colors duration-500 shadow-xl">
            {/* Visual Header */}
            <div className="flex flex-col sm:flex-row items-start justify-between mb-12 gap-8">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              
              {/* Fake Graph */}
              <div className="flex gap-4 items-center bg-[#111] border border-white/5 rounded-2xl p-5 w-full sm:max-w-[340px]">
                <div className="flex-1 space-y-5">
                  <div>
                    <div className="flex justify-between text-[10px] text-zinc-500 mb-1.5 font-medium">
                      <span>Standard Build</span>
                      <span>4.8s</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-[90%] h-full bg-zinc-600 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-zinc-500 mb-1.5 font-medium">
                      <span className="text-white">Our Architecture</span>
                      <span className="text-emerald-400">0.8s</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-[15%] h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    </div>
                  </div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl p-3 flex flex-col items-center justify-center text-center h-full shrink-0 min-w-[70px]">
                  <span className="text-xl font-bold leading-none mb-1">83%</span>
                  <span className="text-[9px] uppercase tracking-wider font-semibold">Faster</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-2xl font-semibold text-white mb-3">Lightning Fast Performance</h3>
              <p className="text-zinc-400 leading-relaxed max-w-md text-sm">
                Let our engineers handle property discovery, filtering, and market research—wait no, let us build Next.js architectures optimized for flawless Core Web Vitals so you can focus on scaling.
              </p>
            </div>
          </div>

          {/* Card 2: Top Right (5 cols) */}
          <div className="md:col-span-5 bg-[#0a0a0a] rounded-[2rem] border border-white/5 p-8 flex flex-col relative overflow-hidden group hover:border-emerald-500/20 transition-colors duration-500 shadow-xl">
             <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                 <BarChart3 className="w-5 h-5 text-white" />
               </div>
               <div>
                 <h3 className="text-lg font-semibold text-white">Smarter Decisions</h3>
                 <p className="text-xs text-zinc-500 mt-1 leading-relaxed">We evaluate every dollar spent using advanced tracking and market signals.</p>
               </div>
             </div>

             <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-auto bg-[#111] border border-white/5 rounded-2xl p-6">
               <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                 <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                   <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset="30" strokeLinecap="round" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-2xl font-bold text-white">4.2x</span>
                   <span className="text-[9px] text-emerald-500 uppercase tracking-widest font-semibold mt-0.5">Avg ROAS</span>
                 </div>
               </div>

               <div className="flex-1 space-y-2.5 w-full">
                 <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-2.5">
                   <LineChart className="w-3.5 h-3.5 text-zinc-400" />
                   <span className="text-[11px] text-zinc-300 font-medium">Conversion Tracking</span>
                 </div>
                 <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-2.5">
                   <Search className="w-3.5 h-3.5 text-zinc-400" />
                   <span className="text-[11px] text-zinc-300 font-medium">A/B Multivariate</span>
                 </div>
                 <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-2.5">
                   <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                   <span className="text-[11px] text-zinc-300 font-medium">Attribution Model</span>
                 </div>
               </div>
             </div>
          </div>

          {/* Card 3: Bottom Left (7 cols) */}
          <div className="md:col-span-7 bg-[#0a0a0a] rounded-[2rem] border border-white/5 p-8 flex flex-col relative overflow-hidden group hover:border-emerald-500/20 transition-colors duration-500 shadow-xl">
             <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                 <BellRing className="w-5 h-5 text-white" />
               </div>
               <div>
                 <h3 className="text-xl font-semibold text-white">Continuous Monitoring</h3>
                 <p className="text-sm text-zinc-400 mt-1 max-w-sm leading-relaxed">Your dedicated team continuously tracks ad performance and funnel metrics to iterate in real-time.</p>
               </div>
             </div>

             <div className="mt-auto bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="space-y-4 flex-1 w-full">
                  <h4 className="text-xs font-bold text-white mb-2">Live Campaign Feed</h4>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-zinc-500" />
                    <span className="text-xs text-zinc-300">Monitoring Market 24/7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-white">New Winning Creative Found</span>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md uppercase tracking-wider font-bold ml-auto">Applied</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 flex items-center justify-center rounded-full bg-amber-500/20">
                       <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    </div>
                    <span className="text-xs text-white">CPA dropped by 14%</span>
                    <span className="text-[9px] bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-md uppercase tracking-wider font-bold ml-auto">Alert</span>
                  </div>
                </div>

                <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full border border-emerald-500/10 animate-[pulse_4s_ease-in-out_infinite]" />
                  <div className="absolute inset-6 rounded-full border border-emerald-500/20 animate-[pulse_3s_ease-in-out_infinite]" />
                  <div className="absolute inset-12 rounded-full border border-emerald-500/30" />
                  <div className="relative w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,1)]" />
                  </div>
                </div>
             </div>
          </div>

          {/* Card 4: Bottom Right (5 cols) */}
          <div className="md:col-span-5 bg-[#0a0a0a] rounded-[2rem] border border-white/5 p-8 flex flex-col relative overflow-hidden group hover:border-emerald-500/20 transition-colors duration-500 shadow-xl">
             <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 shrink-0">
               <Sparkles className="w-5 h-5 text-white" />
             </div>

             <div className="mb-10">
               <h3 className="text-2xl font-semibold text-white mb-2">AI-Powered Insight</h3>
               <p className="text-sm text-zinc-400 leading-relaxed">Get actionable insights and forecasting that help you scale revenue with absolute confidence.</p>
             </div>

             <div className="bg-[#111] rounded-2xl p-6 border border-white/5 mt-auto">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center">
                      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="48" stroke="#10b981" strokeWidth="4" fill="none" strokeDasharray="301.6" strokeDashoffset="12" strokeLinecap="round" />
                      </svg>
                      <span className="text-sm font-bold text-white">96</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white mb-1">Growth Potential</div>
                      <div className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full inline-flex items-center gap-1 font-medium">
                        <Sparkles className="w-3 h-3" /> Excellent
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-2">Market Snapshot</h4>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-2 font-medium">
                      <span>Organic Traffic</span>
                      <span className="text-emerald-400 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> 14.2%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-2 font-medium">
                      <span>Paid Conversions</span>
                      <span className="text-emerald-400 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> 8.4%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-[65%] h-full bg-zinc-400 rounded-full" />
                    </div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

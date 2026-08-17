import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-[1200px] z-50">
      <div className="flex items-center justify-between bg-black/40 backdrop-blur-xl border border-white/10 rounded-full pl-6 pr-3 py-2.5 shadow-2xl">
        
        {/* Left: Logo & Subtext */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/20">
            <span className="font-bold text-white text-xs">OYW</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-white leading-none">OnlyYourWork</span>
            <span className="text-[10px] text-zinc-500 leading-none mt-1">Premium Creative Studio</span>
          </div>
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {["Home", "Services", "Work", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Right: CTA Button */}
        <button className="flex items-center gap-2 rounded-full bg-[#dcfce7] p-1 pr-4 transition-transform hover:scale-105 active:scale-95">
          <span className="text-[11px] font-bold text-black tracking-tight ml-3">
            START PROJECT
          </span>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black">
            <ArrowUpRight className="h-3 w-3 text-white" strokeWidth={3} />
          </div>
        </button>
      </div>
    </header>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/5 px-6 lg:px-12 py-32 pb-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        
        {/* Top: Massive CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-6">
              Let's build <br className="hidden md:block" />
              something great.
            </h2>
            <Link 
              href="mailto:hello@onlyyourwork.com"
              className="inline-flex items-center gap-2 text-lg md:text-xl font-medium text-zinc-400 hover:text-[#D2B48C] transition-colors group"
            >
              hello@onlyyourwork.com
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="flex flex-col gap-4 text-sm font-medium text-zinc-500">
            <Link href="#services" className="hover:text-white transition-colors">Services</Link>
            <Link href="#work" className="hover:text-white transition-colors">Our Work</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>

        {/* Bottom: Copyright & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-zinc-900/50 text-xs font-medium text-zinc-600">
          <p>© {new Date().getFullYear()} OnlyYourWork Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Twitter (X)</Link>
            <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

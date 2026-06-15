import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    "Home", "About Us", "Services", "Recruitment", "Travel", "Our Shop", "Own a Store"
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#030816]/90 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-cyan-400">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M8 6v12M16 6v12" />
              <path d="M5 21h14" />
              <path d="M5 3h14" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-medium text-[1.15rem] leading-none tracking-[0.1em] font-heading">PILLAR 5</span>
            <span className="text-cyan-400/80 text-[0.55rem] font-medium tracking-[0.45em] mt-[5px] leading-none">GROUP</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <a key={i} href={`#${link.toLowerCase().replace(/ /g, "-")}`} className={`text-[14px] font-light hover:text-white transition-colors relative group py-1 ${link === "Home" ? "text-cyan-400" : "text-slate-300"}`}>
              {link}
              {link === "Home" && (
                <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center">
          <a href="#contact" className="relative hidden md:inline-flex h-[42px] items-center justify-center rounded-md border border-cyan-500/40 bg-white/[0.02] hover:bg-cyan-900/20 px-6 text-[14px] font-light text-white transition-colors group overflow-hidden">
            Get Started
            <ArrowUpRight className="ml-2 w-4 h-4 text-cyan-400 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

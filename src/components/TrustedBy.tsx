import { motion } from "motion/react";

export function TrustedBy() {
  return (
    <section className="py-20 border-y border-cyan-500/10 bg-[#02050f] overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 text-center">
        <span className="text-cyan-500/50 text-[11px] font-semibold tracking-[0.2em] uppercase mb-10 block">
          TRUSTED BY INDUSTRY LEADERS & PARTNERS
        </span>
        
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60 saturate-0 hover:saturate-100 transition-all duration-700">
           {/* Replace these with actual SVGs or logos if available */}
           {[
             { name: "Microsoft" },
             { name: "FNB" },
             { name: "Afrika Tikkun" },
             { name: "CPUT" },
             { name: "YALDA" }
           ].map((logo, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: i * 0.1 }}
               className="text-2xl font-heading font-bold text-white tracking-widest uppercase hover:text-cyan-400 transition-colors"
             >
               {logo.name}
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

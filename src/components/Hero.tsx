import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, Briefcase, LineChart } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100vh] flex flex-col pt-[180px] pb-24 overflow-hidden justify-center bg-[#030816]">
      {/* Background Layer with Deep Cyan Glowing Aura & Grid Floor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Top Right Cyan Glow */}
        <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12),transparent_60%)] blur-[50px]"></div>
        
        {/* Bottom Left Deep Navy Glow */}
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(3,15,40,0.8),transparent_60%)]"></div>

        {/* Cinematic Grid Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-[45vh] pointer-events-none overflow-hidden">
          {/* Mask to fade out the top of the grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(3,8,22,1)_0%,transparent_100%)] z-10 w-full h-full"></div>
          
          <div className="absolute inset-0 [transform:perspective(1200px)_rotateX(75deg)] origin-bottom z-0 opacity-80">
            <div className="absolute inset-[-100%] top-0 h-[200%] w-[300%] bg-[linear-gradient(to_right,rgba(34,211,238,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.15)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
            
            {/* Glowing lines crossing the grid randomly */}
            <div className="absolute left-[30%] top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-cyan-400/50 to-cyan-500/20 shadow-[0_0_20px_rgba(34,211,238,0.8)]"></div>
            <div className="absolute left-[58%] top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-blue-400/40 to-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.6)]"></div>
          </div>
        </div>
      </div>

      <div className="relative z-20 max-w-[1280px] mx-auto w-full px-6 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start text-left lg:w-1/2"
        >
          <h1 className="text-[48px] md:text-[68px] font-heading font-light text-white tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
            Setting a new <br/>
            standard in <br/>
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-cyan-500">Business Innovation</span>
          </h1>
          
          <p className="text-[19px] text-cyan-50/70 font-light max-w-md mb-10 leading-[1.6]">
            moving beyond traditional solutions to strategic automation and true enterprise autonomy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-4 mt-2">
            <a href="#services" className="relative inline-flex h-[46px] items-center justify-center rounded-md border border-cyan-500/40 bg-[#08152e]/40 hover:bg-cyan-900/40 px-8 text-[15px] font-light text-white transition-all duration-300 group shadow-[0_4px_20px_rgba(34,211,238,0.15)] hover:shadow-[0_4px_30px_rgba(34,211,238,0.3)] backdrop-blur-sm">
              Explore Services
              <ArrowRight className="ml-3 w-4 h-4 text-cyan-400 group-hover:translate-x-[3px] transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Right Content Column (Glowing Glass Cards simulating the chart's presence) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:w-1/2 w-full flex flex-col gap-8 relative"
        >
          {/* Card 1 */}
          <div className="relative group rounded-xl border border-cyan-500/20 bg-[#040d1e]/60 backdrop-blur-md p-8 overflow-hidden hover:bg-[#061229]/80 transition-colors duration-500 shadow-[0_10px_50px_rgba(0,0,0,0.6)] md:ml-12">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-[56px] h-[56px] rounded-lg border border-cyan-400/30 bg-cyan-950/40 flex items-center justify-center shadow-[inset_0_0_15px_rgba(34,211,238,0.15)] group-hover:shadow-[inset_0_0_25px_rgba(34,211,238,0.3)] transition-shadow">
                    <Briefcase className="w-6 h-6 text-cyan-400 stroke-[1.5]" />
                </div>
                <div className="flex flex-col h-full pt-1">
                  <h3 className="text-[22px] font-heading font-medium text-white mb-2 tracking-wide">Business Solutions</h3>
                  <p className="text-cyan-100/60 text-[15px] font-light leading-relaxed mb-4 max-w-[280px]">
                     Recruitment, operations, consulting, and enterprise support tailored for growth.
                  </p>
                </div>
              </div>
          </div>
          
          {/* Card 2 */}
          <div className="relative group rounded-xl border border-cyan-500/20 bg-[#040d1e]/60 backdrop-blur-md p-8 overflow-hidden hover:bg-[#061229]/80 transition-colors duration-500 shadow-[0_10px_50px_rgba(0,0,0,0.6)] md:mr-12">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-40 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-[56px] h-[56px] rounded-lg border border-cyan-400/30 bg-cyan-950/40 flex items-center justify-center shadow-[inset_0_0_15px_rgba(34,211,238,0.15)] group-hover:shadow-[inset_0_0_25px_rgba(34,211,238,0.3)] transition-shadow">
                    <LineChart className="w-6 h-6 text-cyan-400 stroke-[1.5]" />
                </div>
                <div className="flex flex-col h-full pt-1">
                  <h3 className="text-[22px] font-heading font-medium text-white mb-2 tracking-wide">Digital Transformation</h3>
                  <p className="text-cyan-100/60 text-[15px] font-light leading-relaxed mb-4 max-w-[280px]">
                     Modern tools, automation, and strategic innovation to help businesses scale effortlessly.
                  </p>
                </div>
              </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

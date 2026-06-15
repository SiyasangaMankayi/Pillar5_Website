import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Mission() {
  return (
    <section id="about-us" className="relative py-24 z-10 bg-[#030816]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-20">

         <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#050b1a]/80 border border-cyan-500/10 rounded-[24px] p-10 md:p-16 lg:p-20 relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl"
         >
            {/* Subtle top right lighting to give depth to the card */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.05),transparent_60%)] pointer-events-none"></div>
            
            {/* Soft left linear accent line */}
            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent"></div>

            {/* Top Section */}
            <div className="text-center max-w-4xl mx-auto mb-20 relative z-10">
                <span className="text-cyan-400 text-[12px] font-medium tracking-[0.2em] uppercase mb-6 block">
                  OUR MISSION & STRATEGIC POSITION
                </span>
                <h2 className="text-4xl md:text-[48px] font-heading font-medium text-white mb-8 leading-[1.2]">
                    Connecting Potential <span className="font-light text-cyan-50/80">With Opportunity</span>
                </h2>
                <p className="text-cyan-50/60 font-light text-[17px] leading-[1.8] max-w-3xl mx-auto">
                    Pillar 5 Group is a dynamic business solutions provider based at the CPUT Business Innovation and Incubation Centre (BIIC). We are dedicated to empowering enterprises and individuals through expert business support, workforce solutions, and strategic consulting. Our mission is to connect and enable entrepreneurs by providing market-driven business support, data-driven insights, and workforce solutions that drive measurable impact and long-term success.
                </p>
            </div>

            {/* Grid Section - 3 columns aligned exactly like the image */}
            <div className="relative z-10 pt-2 border-t border-cyan-500/10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 mt-12">
                 {/* Column 1 */}
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Proven Track Record</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8">
                       Delivering tangible results and business growth for SMEs and corporates
                    </p>
                 </div>
                 {/* Column 2 */}
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Deep Market Insight</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8">
                       Specialized understanding of underserved South African markets
                    </p>
                 </div>
                 {/* Column 3 */}
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Ecosystem Anchor</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8 pr-4">
                       Strategically based within a leading academic incubation hub, creating a direct pipeline for talent and innovation
                    </p>
                 </div>
              </div>

              {/* Bottom CTA aligned left, perfectly matching indentation */}
              <div className="pl-8 mt-10">
                 <a href="#partner" className="inline-flex items-center justify-center px-6 py-[10px] rounded-[6px] bg-cyan-500 hover:bg-cyan-400 text-[#030816] text-[14px] font-medium transition-colors group shadow-sm shadow-cyan-500/20">
                     Partner With Us
                     <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </a>
              </div>
            </div>

         </motion.div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-[#030816]">
       <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-20">

         {/* Call to action card (Matching the image provided previously) */}
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#050b1a]/80 border border-cyan-500/10 rounded-[24px] p-10 md:p-16 relative overflow-hidden mb-24 shadow-[0_8px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl"
         >
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent"></div>
            
            <div className="text-center max-w-4xl mx-auto mb-16 relative z-10">
                <h2 className="text-4xl md:text-[48px] font-heading font-medium text-white mb-6 leading-[1.2]">
                    Let's Build the Future <span className="font-light text-cyan-50/80">Together</span>
                </h2>
                <p className="text-cyan-50/60 font-light text-[17px] leading-[1.8] max-w-3xl mx-auto">
                    Partner with Pillar 5 Group to co-create impactful projects that drive innovation, empower communities, and generate sustainable economic growth.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pl-4 md:pl-8 mb-12 border-t border-cyan-500/10 pt-12 relative z-10">
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Quick Implementation</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8">
                       Get your projects live in weeks, not months
                    </p>
                 </div>
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Proven Track Record</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8">
                       Delivering tangible results for SMMEs and corporates
                    </p>
                 </div>
                 <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                       <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 text-cyan-400" strokeWidth={2} />
                       <h4 className="text-white font-medium text-[16px] font-heading">Expert Team</h4>
                    </div>
                    <p className="text-cyan-50/50 text-[14px] leading-relaxed font-light pl-8">
                       Dedicated professionals with deep market insight
                    </p>
                 </div>
            </div>
            <div className="pl-4 md:pl-8 mt-10 relative z-10">
                 <a href="#form" className="inline-flex items-center justify-center px-6 py-[10px] rounded-[6px] bg-cyan-500 hover:bg-cyan-400 text-[#030816] text-[14px] font-medium transition-colors group shadow-sm shadow-cyan-500/20">
                     Get In Touch
                     <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </a>
            </div>
         </motion.div>

         {/* The Form Section */}
         <div id="form" className="pt-12 text-center mb-16 relative z-10">
             <span className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/20 text-cyan-400 text-[11px] font-medium tracking-[0.1em] uppercase mb-6 bg-cyan-950/20">
               GET IN TOUCH
             </span>
             <h2 className="text-4xl md:text-[48px] font-heading font-medium text-white mb-4">
                Start Your Journey With Us
             </h2>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative z-10 max-w-5xl mx-auto">
             <div className="lg:col-span-7">
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="space-y-6">
                   <div className="border border-cyan-500/20 rounded-lg bg-[#050b1a]/50 p-1 flex items-center group focus-within:border-cyan-400/50 transition-colors">
                     <span className="pl-4 text-cyan-50/40 text-[13px] w-24">Name</span>
                     <input type="text" placeholder="Your Name" className="w-full bg-transparent border-none px-4 py-3 text-white placeholder:text-cyan-50/20 focus:outline-none text-[15px]" />
                   </div>
                   <div className="border border-cyan-500/20 rounded-lg bg-[#050b1a]/50 p-1 flex items-center group focus-within:border-cyan-400/50 transition-colors">
                     <span className="pl-4 text-cyan-50/40 text-[13px] w-24">Email</span>
                     <input type="email" placeholder="example@company.com" className="w-full bg-transparent border-none px-4 py-3 text-white placeholder:text-cyan-50/20 focus:outline-none text-[15px]" />
                   </div>
                   <div className="border border-cyan-500/20 rounded-lg bg-[#050b1a]/50 p-1 flex items-start group focus-within:border-cyan-400/50 transition-colors">
                     <span className="pl-4 pt-4 text-cyan-50/40 text-[13px] w-24">Message</span>
                     <textarea rows={4} placeholder="How can we help you?" className="w-full bg-transparent border-none px-4 py-3 text-white placeholder:text-cyan-50/20 focus:outline-none resize-none pt-4 text-[15px]"></textarea>
                   </div>
                 </div>

                 <button type="submit" className="px-8 py-3 bg-white text-[#030816] hover:bg-cyan-50 font-medium rounded-lg transition-colors flex items-center text-[14px]">
                   Send Message
                   <ArrowRight className="ml-2 w-4 h-4" />
                 </button>
               </form>
             </div>
             
             <div className="lg:col-span-5 flex flex-col justify-start">
                <h3 className="text-[20px] font-heading font-medium text-white mb-8 border-b border-cyan-500/10 pb-4">
                  Or reach us directly:
                </h3>
                
                <div className="space-y-8">
                   <div>
                     <h4 className="text-cyan-50/40 text-[12px] uppercase tracking-wider mb-2">Email</h4>
                     <a href="mailto:info@pillar5group.co.za" className="text-white text-[16px] hover:text-cyan-400 transition-colors block">info@pillar5group.co.za</a>
                   </div>
                   <div>
                     <h4 className="text-cyan-50/40 text-[12px] uppercase tracking-wider mb-2">Call</h4>
                     <a href="tel:+27645386885" className="text-white text-[16px] hover:text-cyan-400 transition-colors block">+27 64 538 6885</a>
                   </div>
                   <div>
                     <h4 className="text-cyan-50/40 text-[12px] uppercase tracking-wider mb-2">Website</h4>
                     <a href="https://www.pillar5group.co.za" className="text-white text-[16px] hover:text-cyan-400 transition-colors block mb-1">www.pillar5group.com</a>
                     <a href="https://www.pillar5group.co.za" className="text-white text-[16px] hover:text-cyan-400 transition-colors block">www.pillar5group.co.za</a>
                   </div>
                   <div>
                     <h4 className="text-cyan-50/40 text-[12px] uppercase tracking-wider mb-2">Address</h4>
                     <p className="text-white text-[16px] leading-relaxed">
                       Business Innovation & Incubation Centre,<br/>
                       CPUT, District Six Campus,<br/>
                       Cape Town
                     </p>
                   </div>
                </div>
             </div>
         </div>
       </div>
    </section>
  );
}

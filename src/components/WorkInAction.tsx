import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function WorkInAction() {
  return (
    <section className="py-24 relative bg-[#030816]">
       <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        
        {/* Gallery Section */}
        <div className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-cyan-500/10"
          >
            <div>
              <span className="text-cyan-400 text-[12px] font-medium tracking-[0.2em] uppercase mb-4 block">
                OUR WORK IN ACTION
              </span>
              <h2 className="text-3xl md:text-[40px] font-heading font-medium text-white leading-tight">
                Showcasing real impact <br />
                <span className="font-light text-cyan-50/80">across South Africa</span>
              </h2>
            </div>
            
            <div className="md:text-right pb-2">
                 <a href="#" className="inline-flex items-center justify-center px-5 py-2 rounded-full border border-cyan-500/30 text-white text-[13px] font-medium hover:bg-cyan-500/10 transition-colors">
                     View All Projects
                     <ArrowRight className="ml-2 w-3.5 h-3.5" />
                 </a>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            {[
              {
                title: "Community Engagement",
                topic: "Speaking Event",
                image: "1542744173-8e7e53415bb0"
              },
              {
                title: "Business Networking",
                topic: "Dinner Event",
                image: "1515169067868-5387aec9a57c"
              },
              {
                title: "Tech Training",
                topic: "Digital Skills Development",
                image: "1531482615713-2afd69097998"
              },
              {
                title: "Workforce Training",
                topic: "Session",
                image: "1522071820081-009f0129c71c"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-xl overflow-hidden bg-[#050b1a]/40 border border-cyan-500/10 hover:border-cyan-500/30 transition-all flex flex-col md:flex-row md:h-[220px]"
              >
                <div className="md:w-[35%] h-[200px] md:h-full relative overflow-hidden">
                   <div className="absolute inset-0 bg-cyan-900/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                   <img 
                     src={`https://images.unsplash.com/photo-${item.image}?auto=format&fit=crop&q=80&w=800`} 
                     alt={item.title}
                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-100 grayscale-[30%]"
                   />
                </div>
                
                <div className="md:w-[65%] p-8 md:p-10 flex flex-col justify-center relative">
                   <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-l from-transparent via-cyan-500/10 to-transparent"></div>
                   <div className="absolute left-0 top-0 w-[1px] h-full hidden md:block bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent"></div>
                   
                   <span className="text-cyan-500/60 text-[12px] font-medium tracking-widest uppercase mb-3 inline-block font-heading">{item.topic}</span>
                   <h3 className="text-white font-medium text-[24px] mb-4 font-heading group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                   <div className="mt-auto flex items-center text-[13px] text-cyan-400 font-medium">
                     View details
                     <ArrowRight className="ml-2 w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Impact Section formatted to match linear clean style */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-cyan-500/10 pt-16 flex flex-col md:flex-row gap-12 lg:gap-24 items-center"
        >
            <div className="lg:w-1/3 w-full">
              <span className="text-cyan-400 text-[12px] font-medium tracking-[0.2em] uppercase mb-4 block">
                IMPACT & PROOF OF CONCEPT
              </span>
              <h2 className="text-3xl md:text-[40px] font-heading font-medium text-white leading-tight">
                Demonstrating <br/> <span className="font-light text-cyan-50/80">Tangible Results</span>
              </h2>
            </div>

            <div className="lg:w-2/3 w-full bg-[#050b1a]/60 border border-cyan-500/10 rounded-2xl p-10 md:p-12 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-cyan-500"></div>
               
               <div className="pl-4">
                 <p className="text-[20px] md:text-[24px] font-heading font-light text-white leading-[1.6] mb-8">
                   "Your business support service has been invaluable... we've seen improved productivity and customer satisfaction."
                 </p>
                 <div className="flex items-center gap-4">
                   <div className="h-px bg-cyan-500/30 w-8"></div>
                   <p className="text-cyan-400 font-medium font-heading text-[15px] tracking-wide">Benjamin Commodities</p>
                 </div>
               </div>
            </div>
        </motion.div>

       </div>
    </section>
  );
}

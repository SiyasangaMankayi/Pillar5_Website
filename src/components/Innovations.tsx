import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Innovations() {
  const projects = [
    {
      num: "01",
      title: "CPUT BIIC Hub",
      desc: "Our base is a collaborative engine. We partner with CPUT to incubate small businesses and host students, creating a vibrant innovation pipeline."
    },
    {
      num: "02",
      title: "E-100 Initiative",
      desc: "A targeted program to formalize and scale 100 informal sector businesses through digital enablement and operational support."
    },
    {
      num: "03",
      title: "International Collaboration",
      desc: "A proud partnership with YALDA (Young African Leaders Initiative Diaspora Arena) to connect our initiatives with a global network and best practices."
    },
    {
      num: "04",
      title: "GBV Command Centre",
      desc: "A visionary project to develop a technology-driven command center addressing gender-based violence. This initiative will leverage our app development and avatar creation capabilities to provide accessible, safe, and anonymous support resources and emergency coordination."
    },
    {
      num: "05",
      title: "AfCFTA Roadshow",
      desc: "A multi-city roadshow to educate and prepare South African SMMEs and informal traders to leverage the opportunities within the African Continental Free Trade Area (AfCFTA). This project will provide market insights, export readiness training, and direct B2B linkage facilitation."
    }
  ];

  return (
    <section className="py-24 relative bg-[#030816] overflow-hidden">
      {/* Background line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"></div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-cyan-500/10"
        >
          <div>
            <span className="text-cyan-400 text-[12px] font-medium tracking-[0.2em] uppercase mb-4 block">
              INNOVATIONS & STRATEGIC PARTNERSHIPS
            </span>
            <h2 className="text-3xl md:text-[40px] font-heading font-medium text-white mb-4 leading-[1.2] max-w-xl">
              Pioneering Future-Ready <br />
              <span className="font-light text-cyan-50/80">Initiatives</span>
            </h2>
          </div>
          <div className="md:text-right pb-2">
            <span className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/20 text-cyan-400 text-[11px] font-medium tracking-[0.1em] uppercase bg-cyan-950/20">
              2026 ROADMAP: Projects Seeking Funding
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col border border-cyan-500/10 rounded-2xl p-8 md:p-10 hover:border-cyan-500/30 bg-[#050b1a]/40 hover:bg-[#050b1a]/80 transition-all duration-300 group ${i === 3 || i === 4 ? "md:col-span-2 lg:col-span-1" : i === 0 ? "md:col-span-2" : ""}`}
            >
               <div className="flex items-center gap-4 mb-6">
                 <span className="text-cyan-500/40 text-[14px] font-medium font-heading tracking-widest">{project.num}</span>
                 <div className="h-[1px] flex-grow bg-cyan-500/10"></div>
               </div>
               
               <h3 className="text-[22px] font-heading font-medium text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {project.title}
               </h3>
               
               <p className="text-cyan-50/60 text-[15px] leading-[1.8] font-light relative z-10 flex-grow">
                  {project.desc}
               </p>
               
               <div className="mt-8 pt-6 border-t border-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href="#" className="inline-flex items-center text-[13px] font-medium text-cyan-400">
                    Learn more about this project
                    <ArrowRight className="ml-2 w-4 h-4 translate-x-0" />
                  </a>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

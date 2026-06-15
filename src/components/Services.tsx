import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Services() {
  const services = [
    {
      num: "01",
      title: "Enterprise & Business Support",
      desc: "Strategic consulting, operations support, and business growth solutions for enterprises."
    },
    {
      num: "02",
      title: "Workforce Solutions & Talent Acceleration",
      desc: "Talent sourcing, skills development, graduate placement, and workforce acceleration programs."
    },
    {
      num: "03",
      title: "Digital Marketing & Customer Engagement",
      desc: "Data-driven marketing, brand strategies, and customer engagement that drives real results."
    },
    {
      num: "04",
      title: "Tech & Digital Innovation",
      desc: "Digital transformation, automation, and innovative tech solutions for modern businesses."
    },
    {
      num: "05",
      title: "Strategic Incubation",
      desc: "Partner with CPUT to incubate startups and student ventures with mentorship and market access."
    }
  ];

  return (
    <section id="services" className="py-24 relative z-10 bg-[#030816]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative">
        <div className="mb-16">
          <span className="text-cyan-400 text-[12px] font-medium tracking-[0.2em] uppercase mb-4 block">
            OUR CORE SERVICE PILLARS
          </span>
          <h2 className="text-3xl md:text-[40px] font-heading font-medium text-white mb-4 leading-tight max-w-2xl">
            Integrated Solutions for <span className="font-light text-cyan-50/80">Sustainable Development</span>
          </h2>
        </div>

        <div className="flex flex-col border-t border-cyan-500/10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group border-b border-cyan-500/10 py-8 lg:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-[#050b1a]/60 transition-colors px-4 -mx-4 rounded-lg"
            >
              <div className="flex items-center gap-6 lg:gap-12 lg:w-1/2">
                <span className="text-cyan-500/30 text-2xl font-light font-heading w-8">{service.num}</span>
                <h3 className="text-[20px] font-heading font-medium text-white group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
              </div>
              
              <div className="lg:w-[35%] pl-14 lg:pl-0">
                <p className="text-cyan-50/60 font-light text-[15px] leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <div className="lg:w-[15%] flex lg:justify-end pl-14 lg:pl-0 mt-2 lg:mt-0">
                <a href="#" className="inline-flex items-center text-[13px] font-medium text-cyan-500 group-hover:text-cyan-400 transition-colors">
                  Explore Service
                  <ArrowRight className="ml-2 w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

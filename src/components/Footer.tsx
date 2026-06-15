export function Footer() {
  return (
    <footer className="bg-[linear-gradient(to_bottom,#030816,#01030a)] pt-20 pb-8 relative z-10 overflow-hidden border-t border-cyan-500/10">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.04),transparent_70%)] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.02),transparent_60%)] pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">

        {/* Logo Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-cyan-400">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16M8 6v12M16 6v12" />
                <path d="M5 21h14" />
                <path d="M5 3h14" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-medium text-[1.25rem] leading-none tracking-[0.1em] font-heading">PILLAR 5</span>
              <span className="text-cyan-400/80 text-[0.6rem] font-medium tracking-[0.45em] mt-[5px] leading-none">GROUP</span>
            </div>
          </div>
          <p className="text-cyan-50/70 font-light text-[15px] ml-[44px]">Empowering Businesses. Driving Growth.</p>
        </div>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-cyan-500/20 mb-16 relative">
           <div className="absolute left-0 top-[-2px] w-[5px] h-[5px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
           <div className="absolute right-0 top-[-2px] w-[5px] h-[5px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-24 lg:w-4/5 pt-4">
          {/* Column 1 */}
          <div>
            <h4 className="text-white text-[13px] font-medium uppercase tracking-[0.15em] mb-8 font-heading">Discover</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Enterprise Support</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Workforce Solutions</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Digital Marketing</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Tech Innovation</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Strategic Incubation</a></li>
            </ul>
          </div>
          
          {/* Column 2 */}
          <div>
            <h4 className="text-white text-[13px] font-medium uppercase tracking-[0.15em] mb-8 font-heading">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">News & Opinion</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Hub Projects</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Podcasts</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Impact Reports</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Customer Support</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-white text-[13px] font-medium uppercase tracking-[0.15em] mb-8 font-heading">About Pillar 5</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">About us</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Our Team</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Careers</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Our Locations</a></li>
              <li><a href="#" className="text-cyan-50/60 hover:text-cyan-400 text-[14.5px] font-light transition-colors block">Our Experts</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center pb-8 gap-8">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 md:gap-8 text-[14px]">
            <a href="#" className="text-cyan-50/60 hover:text-white font-light transition-colors">Terms of use</a>
            <a href="#" className="text-cyan-50/60 hover:text-white font-light transition-colors">Privacy</a>
            <a href="#" className="text-cyan-50/60 hover:text-white font-light transition-colors">Policies</a>
            <a href="#" className="text-cyan-50/60 hover:text-white font-light transition-colors">Cookie Policy</a>
          </div>

          <div className="flex items-center gap-6">
             <a href="#" className="text-cyan-50/50 hover:text-white transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
             </a>
              <a href="#" className="text-cyan-50/50 hover:text-white transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
             </a>
             <a href="#" className="text-cyan-50/50 hover:text-white transition-colors">
               <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.79 9.882c-2.079-1.34-3.64-1.378-5.322-.924-.766.208-1.46.544-2.468.544-1.008 0-1.703-.336-2.469-.544-1.68-.454-3.243-.416-5.322.924C2.106 11.238 0 14.186 0 17c0 3.393 2.155 7 7 7 1.488 0 2.56-.505 3.32-.823.195-.08.411-.177.68-.177.269 0 .485.097.68.177.76.318 1.832.823 3.32.823 4.845 0 7-3.607 7-7 0-2.814-2.106-5.762-4.21-7.118z"/></svg>
             </a>
             <a href="#" className="text-cyan-50/50 hover:text-white transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
             </a>
          </div>
        </div>

        <div className="text-center text-cyan-50/30 text-[13px] pt-8 border-t border-cyan-500/10 font-light">
          © 2026 Pillar 5 Group. All rights reserved.
        </div>

      </div>
    </footer>
  );
}


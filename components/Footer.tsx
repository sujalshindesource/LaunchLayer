"use client";

import { ArrowUp, Sparkles } from "lucide-react";

export default function Footer() {
  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const lenis = (window as any).lenis;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.5 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative bg-[#000F08] py-12 md:py-20 w-full overflow-hidden">
      {/* Accent Red Line Overlay at Top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-red/45 to-transparent"></div>

      {/* Cinematic Red Glow Atmosphere Backdrop */}
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[70vw] h-[35vw] rounded-full ambient-glow-red opacity-25 mix-blend-screen pointer-events-none filter blur-3xl -z-10"></div>

      <div className="mx-auto max-w-7xl px-6 md:px-12 w-full flex flex-col gap-12 md:gap-16">
        
        {/* Top Section: Logo & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo Col */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a
              href="#home"
              onClick={handleScrollTop}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <span className="text-[16px] font-bold uppercase tracking-[0.35em] text-white transition-all group-hover:tracking-[0.38em] group-hover:text-brand-red select-none">
                Launch<span className="text-white/60 group-hover:text-white">Layer</span>
              </span>
            </a>
            
            <p className="max-w-xs text-[13px] sm:text-[14px] text-white/40 leading-relaxed font-light mt-2">
              Launch Layer constructs immersive digital portals, premium 3D structures, and Apple-grade systems layer by layer.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-mono text-[11px] sm:text-[12px] uppercase tracking-wider text-white/40">Navigation Nodes</h4>
            <div className="grid grid-cols-2 gap-2">
              <a href="#home" onClick={handleScrollTop} className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
                Home
              </a>
              <a href="#services" onClick={(e) => handleLinkClick(e, "#services")} className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
                Services
              </a>
              <a href="#work" onClick={(e) => handleLinkClick(e, "#work")} className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
                Work
              </a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, "#contact")} className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
                Contact
              </a>
            </div>
          </div>

          {/* Contact quick info */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-mono text-[11px] sm:text-[12px] uppercase tracking-wider text-white/40">Get In Touch</h4>
            <a href="mailto:ezdeals.headquarter@gmail.com" className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
              ezdeals.headquarter@gmail.com
            </a>
            <a href="tel:+91 8422874964" className="text-[13px] sm:text-[14px] text-white/60 hover:text-brand-red transition-colors w-fit">
              +91 8422874964
            </a>
          </div>
        </div>

        {/* Dynamic sub-divider line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Bottom Section: Legal & Copyrights */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-2 gap-6 font-mono text-[11px] sm:text-[12px] uppercase tracking-widest text-white/30">
          
          {/* Copyrights */}
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-brand-red animate-pulse" />
            <span>&copy; {new Date().getFullYear()} Launch Layer. All Systems operational.</span>
          </div>

          {/* Legal link rows */}
          <div className="flex gap-6 items-center">
            <a href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </a>
            
            {/* Scroll back up anchor */}
            <a
              href="#home"
              onClick={handleScrollTop}
              className="w-8 h-8 rounded-full border border-white/5 hover:border-brand-red/50 hover:bg-brand-red/5 flex items-center justify-center text-white/50 hover:text-brand-red transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}

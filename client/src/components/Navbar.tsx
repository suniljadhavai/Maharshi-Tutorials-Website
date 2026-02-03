import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Phone, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "Courses" },
    { href: "/results", label: "Results" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-gray-100/50 shadow-sm transition-all duration-300">
      <div className="container-padding flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-primary/10 p-2.5 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner">
            <GraduationCap className="h-7 w-7 transition-transform group-hover:scale-110" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-2xl tracking-tighter leading-none text-slate-900 group-hover:text-primary transition-colors">Maharshi</span>
            <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase opacity-80">Tutorials</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <span 
                className={`text-sm font-semibold transition-all hover:text-primary cursor-pointer relative py-2
                  ${location === link.href ? "text-primary" : "text-slate-600"}
                `}
              >
                {link.label}
                {location === link.href && (
                  <motion.span 
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" 
                  />
                )}
              </span>
            </Link>
          ))}
          <Button 
            variant="default" 
            className="bg-primary hover:bg-primary/90 text-white font-bold px-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
            onClick={() => window.location.href = '/contact'}
          >
            Enroll Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 animate-in slide-in-from-top-5">
          <div className="container-padding flex flex-col gap-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span 
                  className="block px-4 py-2 text-base font-medium text-slate-700 hover:bg-gray-50 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100">
               <Button className="w-full bg-secondary text-secondary-foreground font-bold">
                 Call Now: +91 72180 50378
               </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

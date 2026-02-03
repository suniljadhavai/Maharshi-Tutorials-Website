import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Phone, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container-padding flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none text-slate-900">Maharshi</span>
            <span className="text-xs font-medium text-muted-foreground tracking-widest uppercase">Tutorials</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <span 
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer relative py-1
                  ${location === link.href ? "text-primary font-semibold" : "text-muted-foreground"}
                `}
              >
                {link.label}
                {location === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </span>
            </Link>
          ))}
          <Button 
            variant="default" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold shadow-lg shadow-secondary/20"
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

import { Link } from "wouter";
import { GraduationCap, MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
      <div className="container-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-secondary" />
              <span className="font-display font-bold text-2xl text-white">Maharshi</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering students to achieve their academic dreams through personalized coaching and rigorous preparation for competitive exams.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/"><span className="hover:text-secondary cursor-pointer transition-colors">Home</span></Link></li>
              <li><Link href="/courses"><span className="hover:text-secondary cursor-pointer transition-colors">Our Courses</span></Link></li>
              <li><Link href="/results"><span className="hover:text-secondary cursor-pointer transition-colors">Success Stories</span></Link></li>
              <li><Link href="/about"><span className="hover:text-secondary cursor-pointer transition-colors">About Us</span></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-slate-400">1989, Pune Nagar Rd, Khandve Nagar, Wagholi, Pune, MH 412207</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-slate-400">+91 72180 50378</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-slate-400">info@maharshitutorials.com</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-secondary hover:text-slate-900 transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-secondary hover:text-slate-900 transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-secondary hover:text-slate-900 transition-all">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Maharshi Tutorials. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

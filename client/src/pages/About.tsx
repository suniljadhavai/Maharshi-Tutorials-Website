import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Hero */}
      <div className="bg-slate-50 py-20">
        <div className="container-padding">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-3 block">Since 2008</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
              Empowering Minds, <br/>Shaping Futures
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Maharshi Tutorials was founded with a simple mission: to provide high-quality, accessible education that bridges the gap between potential and performance.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="container-padding py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             {/* Abstract image placeholder using CSS patterns */}
             <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-blue-800 p-8 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
               <div className="text-white text-center z-10">
                 <h3 className="text-6xl font-bold mb-2">15+</h3>
                 <p className="text-xl opacity-90">Years of Excellence</p>
               </div>
             </div>
             <div className="absolute -bottom-6 -right-6 bg-secondary p-8 rounded-xl shadow-xl hidden md:block">
               <p className="font-bold text-slate-900 text-lg">Trusted by <br/>2000+ Parents</p>
             </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">Why We Are Different</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-blue-50 p-2 rounded-lg h-fit">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Personalized Attention</h3>
                  <p className="text-muted-foreground">Small batch sizes ensure every student gets the mentor's time and guidance.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-50 p-2 rounded-lg h-fit">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Result Oriented Approach</h3>
                  <p className="text-muted-foreground">Our methodology is scientifically designed to maximize scores in competitive exams.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-50 p-2 rounded-lg h-fit">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Holistic Development</h3>
                  <p className="text-muted-foreground">Beyond academics, we focus on building confidence, discipline, and critical thinking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/CourseCard";
import { StudentCard } from "@/components/StudentCard";
import { ArrowRight, BookOpen, Users, Trophy, Target } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const features = [
    { icon: <Target className="h-6 w-6" />, title: "Focused Strategy", desc: "Customized study plans for NEET, JEE & CET." },
    { icon: <Users className="h-6 w-6" />, title: "Expert Faculty", desc: "Learn from experienced mentors and top educators." },
    { icon: <BookOpen className="h-6 w-6" />, title: "Comprehensive Material", desc: "In-depth notes, daily practice sheets, and mock tests." },
    { icon: <Trophy className="h-6 w-6" />, title: "Proven Results", desc: "Consistent track record of toppers every year." },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-40 bg-slate-950 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -mr-40 -mt-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -ml-40 -mb-40"></div>
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        <div className="container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-8 backdrop-blur-sm">
                <Trophy className="h-3.5 w-3.5" />
                <span>#1 Rated Coaching in Wagholi</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-display font-black text-white mb-8 leading-[1.1] tracking-tighter">
                Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-yellow-200 to-secondary animate-gradient-x">Concepts</span>, Conquer the Exams
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Premier coaching for <span className="text-white">JEE, NEET, and MH-CET</span>. We bridge the gap between hard work and smart success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/courses">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-10 py-7 rounded-2xl shadow-2xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all group">
                    Explore Our Courses
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 font-bold text-lg px-10 py-7 rounded-2xl backdrop-blur-sm">
                    Book Free Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="relative z-20 -mt-12 mb-12">
        <div className="container-padding">
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-slate-100">
            <div className="text-center px-4">
              <div className="text-3xl font-black text-primary mb-1">99.90</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Highest %ile</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl font-black text-primary mb-1">AIR 113</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Top NEET Rank</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl font-black text-primary mb-1">4.5/5</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Google Rating</div>
            </div>
            <div className="text-center px-4">
              <div className="text-3xl font-black text-primary mb-1">1000+</div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Alumni Network</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-accent/50 border border-accent hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center text-primary shadow-sm mb-4">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section className="py-20 bg-slate-50">
        <div className="container-padding">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Our Programs</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Structured learning paths designed for success in competitive exams.
              </p>
            </div>
            <Link href="/courses">
              <Button variant="ghost" className="hidden md:flex text-primary">View All <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CourseCard 
              title="JEE Main & Advanced" 
              grade="Class 11 & 12"
              description="Comprehensive preparation for engineering aspirants aiming for IITs and NITs."
              features={["Daily Practice Papers", "Video Solutions", "All India Test Series"]}
            />
            <CourseCard 
              title="NEET Medical" 
              grade="Class 11 & 12"
              description="Specialized coaching for medical aspirants with focus on NCERT and advanced concepts."
              features={["NCERT Line-by-Line", "Doubt Clearing Sessions", "Biology Diagrams Focus"]}
            />
            <CourseCard 
              title="MHT-CET / Foundation" 
              grade="Class 8-10"
              description="Strong foundation building for high school students to prepare for future competitions."
              features={["Concept Clarity", "School Exam Prep", "Olympiad Support"]}
            />
          </div>
        </div>
      </section>

      {/* Results Teaser */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="container-padding relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Proving Excellence Year After Year</h2>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                Our students consistently rank among the top percentile in national level exams. 
                At Maharshi Tutorials, we don't just teach; we create toppers.
              </p>
              <div className="grid grid-cols-3 gap-8 mb-10">
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">500+</div>
                  <div className="text-sm opacity-80">Students Qualified</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">15+</div>
                  <div className="text-sm opacity-80">Years Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">100%</div>
                  <div className="text-sm opacity-80">Commitment</div>
                </div>
              </div>
              <Link href="/results">
                <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8">
                  View Hall of Fame
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <StudentCard 
                  student={{ 
                    name: "Aditya", 
                    score: "99.90 %ile", 
                    exam: "MHT-CET" 
                  }} 
                />
                <div className="mt-12">
                  <StudentCard 
                    student={{ 
                      name: "Aabhran", 
                      score: "AIR 113", 
                      exam: "NEET" 
                    }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

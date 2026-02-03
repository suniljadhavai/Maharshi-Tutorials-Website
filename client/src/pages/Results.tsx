import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StudentCard } from "@/components/StudentCard";
import { motion } from "framer-motion";
import { useStudents } from "@/hooks/use-content";

export default function Results() {
  const { data: students, isLoading } = useStudents();

  // Fallback data if API returns empty (for demo purposes based on prompt)
  const fallbackStudents = [
    {
      id: 1,
      name: "Aditya",
      exam: "MHT-CET",
      score: "99.90 Percentile",
      details: "Consistently topped mock tests. Focused on accuracy and speed.",
      isHighlight: true
    },
    {
      id: 2,
      name: "Aabhran",
      exam: "NEET",
      score: "AIR 113",
      details: "Dedicated 12 hours daily. Mastered Biology NCERT completely.",
      isHighlight: true
    },
    {
      id: 3,
      name: "Souvik",
      exam: "JEE Mains",
      score: "95.00 Percentile",
      details: "Strong conceptual understanding in Physics and Math.",
      isHighlight: true
    }
  ];

  const displayStudents = (students && students.length > 0) ? students : fallbackStudents;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Banner Section */}
      <div className="bg-slate-900 pt-12 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="container-padding relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Hall of <span className="text-secondary">Fame</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Celebrating the hard work, dedication, and extraordinary achievements of our students.
          </p>
        </div>
      </div>

      {/* Image Banner from assets - Requested in prompt */}
      <div className="container-padding -mt-16 relative z-20 mb-16">
        <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          <img 
            src="/images/achievements-banner.png" 
            alt="Maharshi Tutorials Achievers" 
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Top Achievers Grid */}
      <div className="container-padding pb-20">
        <h2 className="text-3xl font-bold mb-10 text-center">Our Star Performers</h2>
        
        {isLoading ? (
          <div className="text-center py-20">Loading results...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayStudents.map((student, idx) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <StudentCard student={student} rank={idx + 1} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Quote Section */}
      <div className="bg-white py-20 border-y border-gray-100">
        <div className="container-padding text-center max-w-4xl">
          <blockquote className="text-2xl md:text-3xl font-display font-medium text-slate-800 leading-relaxed mb-6">
            "Success is not an accident. It is hard work, perseverance, learning, studying, sacrifice and most of all, love of what you are doing."
          </blockquote>
          <cite className="text-primary font-bold not-italic">— Pele</cite>
        </div>
      </div>

      <Footer />
    </div>
  );
}

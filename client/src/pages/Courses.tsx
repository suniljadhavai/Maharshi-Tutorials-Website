import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Badge } from "@/components/ui/badge";

export default function Courses() {
  const courses = [
    {
      category: "Engineering",
      items: [
        {
          title: "JEE Mains + Advanced",
          grade: "Class 11 & 12",
          description: "Two-year comprehensive program covering Physics, Chemistry, and Mathematics with advanced problem-solving techniques.",
          features: ["Daily Practice Problems (DPP)", "All India Test Series", "Personalized Mentorship", "Previous Year Questions Analysis"]
        },
        {
          title: "MHT-CET Engineering",
          grade: "Class 12 / Repeater",
          description: "Targeted preparation for Maharashtra State entrance exam with focus on speed, accuracy, and state board syllabus.",
          features: ["State Board Textbook Focus", "Mock Tests", "Time Management Tricks", "Full Syllabus Coverage"]
        }
      ]
    },
    {
      category: "Medical",
      items: [
        {
          title: "NEET Comprehensive",
          grade: "Class 11 & 12",
          description: "Rigorous training for medical aspirants emphasizing Biology NCERT mastery and conceptual clarity in Physics and Chemistry.",
          features: ["NCERT Line-by-line", "Biology Diagrams & Mnemonics", "Regular Assessment", "Doubt Clearing"]
        }
      ]
    },
    {
      category: "Foundation",
      items: [
        {
          title: "Foundation Builder",
          grade: "Class 8, 9 & 10",
          description: "Build a strong base in Science and Math to prepare early for competitive exams like JEE, NEET, and Olympiads.",
          features: ["Concept Clarity", "Logical Reasoning", "Olympiad Prep", "School Exam Excellence"]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <div className="bg-primary text-white py-20">
        <div className="container-padding">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Our Courses</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Designed by experts to help you crack the toughest exams. Choose the path that leads to your dream career.
          </p>
        </div>
      </div>

      <div className="container-padding py-16 space-y-20">
        {courses.map((section, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-slate-900">{section.category}</h2>
              <div className="h-px bg-gray-200 flex-grow"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((course, cIdx) => (
                <CourseCard 
                  key={cIdx}
                  title={course.title}
                  grade={course.grade}
                  description={course.description}
                  features={course.features}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

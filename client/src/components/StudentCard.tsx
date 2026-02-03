import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star } from "lucide-react";
import { type Student } from "@shared/schema";

interface StudentCardProps {
  student: Partial<Student> & {
    name: string;
    score: string;
    exam: string;
    details?: string;
  };
  rank?: number;
}

export function StudentCard({ student, rank }: StudentCardProps) {
  return (
    <div className="group relative h-full">
      <Card className="overflow-hidden border-0 ring-1 ring-slate-200 hover:ring-secondary transition-all duration-500 hover:shadow-2xl bg-white h-full rounded-2xl">
        <div className="aspect-[4/5] relative overflow-hidden">
          {student.imageUrl ? (
            <img 
              src={student.imageUrl} 
              alt={student.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200">
               <span className="text-5xl font-display font-black text-slate-200 tracking-tighter">
                 {student.name.charAt(0)}
               </span>
            </div>
          )}
          
          {/* Rank Badge */}
          {rank && rank <= 3 && (
            <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground font-bold px-4 py-1.5 rounded-full shadow-xl flex items-center gap-2 z-20 scale-90 group-hover:scale-100 transition-transform">
              <Trophy className="h-4 w-4" />
              <span className="text-sm">Rank #{rank}</span>
            </div>
          )}

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
          
          {/* Content Positioned at Bottom */}
          <div className="absolute bottom-0 left-0 w-full p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <span className="inline-block bg-secondary text-secondary-foreground text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm mb-2">
              {student.exam} Topper
            </span>
            <h3 className="text-2xl font-black font-display mb-1 drop-shadow-md">{student.name}</h3>
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 bg-secondary rounded-full" />
              <p className="text-secondary font-bold text-lg">
                {student.score}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

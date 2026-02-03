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
    <div className="group relative">
      <Card className="overflow-hidden border-2 border-transparent hover:border-secondary/50 transition-all duration-300 hover:shadow-xl bg-white h-full">
        {/* Image Placeholder or Actual Image */}
        <div className="aspect-[3/4] relative bg-slate-100 overflow-hidden">
          {student.imageUrl ? (
            <img 
              src={student.imageUrl} 
              alt={student.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
               <span className="text-4xl font-display font-bold text-slate-300">
                 {student.name.charAt(0)}
               </span>
            </div>
          )}
          
          {/* Rank Badge */}
          {rank && rank <= 3 && (
            <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
              <Trophy className="h-3 w-3" />
              Top {rank}
            </div>
          )}

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
          
          {/* Content Positioned at Bottom */}
          <div className="absolute bottom-0 left-0 w-full p-6 text-white">
            <h3 className="text-2xl font-bold font-display mb-1">{student.name}</h3>
            <p className="text-secondary font-semibold flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 fill-secondary" />
              {student.score}
            </p>
            <div className="flex items-center justify-between">
              <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium border border-white/10">
                {student.exam}
              </span>
            </div>
          </div>
        </div>
        
        {student.details && (
          <CardContent className="p-4 bg-slate-50">
             <p className="text-sm text-muted-foreground">{student.details}</p>
          </CardContent>
        )}
      </Card>
    </div>
  );
}

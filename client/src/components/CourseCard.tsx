import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface CourseCardProps {
  title: string;
  description: string;
  features: string[];
  grade: string;
  color?: string;
}

export function CourseCard({ title, description, features, grade }: CourseCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-all duration-300 border-border/50 bg-white group">
      <CardHeader>
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
            {grade}
          </span>
        </div>
        <CardTitle className="text-2xl group-hover:text-primary transition-colors">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-6 line-clamp-2">{description}</p>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
              <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="pt-6 border-t border-gray-50">
        <Link href="/contact" className="w-full">
          <Button className="w-full group-hover:bg-primary group-hover:text-white transition-all" variant="outline">
            Inquire Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

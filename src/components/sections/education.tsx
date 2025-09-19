import { education } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="bg-card">
        <div className="container py-24 sm:py-32">
            <div className="text-center">
                <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
                    Education
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    My academic background and qualifications.
                </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {education.map((edu) => (
                    <Card key={edu.degree} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="items-center">
                            <div className="p-3 rounded-full bg-primary/10 mb-2">
                                <GraduationCap className="h-8 w-8 text-primary" />
                            </div>
                            <CardTitle className="text-lg">{edu.degree}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-semibold">{edu.institution}</p>
                            <p className="text-sm text-muted-foreground">{edu.period}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Education;

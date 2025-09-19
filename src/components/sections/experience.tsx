"use client";

import { useState } from "react";
import { experiences as initialExperiences } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { reorderExperience, Experience } from "@/app/actions";

const ExperienceCard = ({ experience, isLast }: { experience: Experience, isLast: boolean }) => (
    <div className="flex">
      <div className="flex flex-col items-center mr-4">
        <div>
          <div className="flex items-center justify-center w-10 h-10 border-2 border-primary rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </div>
        {!isLast && <div className="w-px h-full bg-border"></div>}
      </div>
      <div className="pb-8">
        <p className="mb-2 text-sm text-primary">{experience.startDate} - {experience.endDate}</p>
        <h3 className="font-semibold text-lg text-foreground">{experience.title}</h3>
        <p className="text-md text-muted-foreground mb-3">{experience.company}</p>
        <p className="text-foreground/80">{experience.description}</p>
      </div>
    </div>
  );
  

const ExperienceSection = () => {
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [keywords, setKeywords] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleReorder = async () => {
    if (!keywords.trim()) {
      toast({ title: "Keywords required", description: "Please enter some keywords to reorder.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const reordered = await reorderExperience({ experiences: initialExperiences, keywords });
      setExperiences(reordered);
      toast({ title: "Timeline Reordered", description: `Experiences relevant to "${keywords}" are now at the top.` });
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to reorder experiences.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setExperiences(initialExperiences);
    setKeywords("");
    toast({ title: "Timeline Reset", description: "The timeline has been reset to its original order." });
  };

  return (
    <section id="experience" className="bg-card">
        <div className="container py-24 sm:py-32">
            <div className="text-center">
                <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">Work Experience</h2>
                <p className="mt-4 text-lg text-muted-foreground">My professional journey and key roles.</p>
            </div>

            <div className="mt-8 max-w-2xl mx-auto bg-background/50 p-4 rounded-lg border">
                <p className="text-center text-sm text-muted-foreground mb-2">
                    Want to see my most relevant experience first? Let AI reorder my timeline for you.
                </p>
                <div className="flex gap-2">
                    <Input
                        type="text"
                        value={keywords}
                        onChange={(e) => setKeywords(e.target.value)}
                        placeholder="e.g., UI/UX, Web Development, Marketing"
                    />
                    <Button onClick={handleReorder} disabled={isLoading}>
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                    <span className="ml-2 hidden sm:inline">Reorder</span>
                    </Button>
                    <Button variant="outline" onClick={handleReset}>Reset</Button>
                </div>
            </div>

            <div className="mt-12 max-w-2xl mx-auto">
                {experiences.map((exp, index) => (
                    <ExperienceCard key={`${exp.company}-${exp.title}`} experience={exp} isLast={index === experiences.length - 1} />
                ))}
            </div>
        </div>
    </section>
  );
};

export default ExperienceSection;

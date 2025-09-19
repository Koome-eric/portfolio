"use client";

import { useState } from "react";
import { skills, skillCategories } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2 } from "lucide-react";
import { getSkillsSummary } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const Skills = () => {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const allSkills = Object.values(skills).flat().map(skill => skill.name);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary("");
    try {
      const result = await getSkillsSummary({ skills: allSkills.join(", ") });
      setSummary(result.summary);
    } catch (error) {
      toast({
        title: "Error Generating Summary",
        description: "There was an issue connecting to the AI service. Please try again later.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="skills" className="container py-24 sm:py-32">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          A snapshot of the technologies I work with.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(skills) as Array<keyof typeof skills>).map((category) => {
            const skillList = skills[category];
            const CategoryIcon = skillCategories[category]?.icon;
            return (
              <Card key={category} className="shadow-md hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {CategoryIcon && <CategoryIcon className="h-6 w-6 text-primary" />}
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {skillList.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <li key={skill.name} className="flex items-center gap-3">
                          {SkillIcon && <SkillIcon className="h-5 w-5 text-muted-foreground flex-shrink-0" />}
                          <span className="text-sm">{skill.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            )
          }
        )}
      </div>

      <div className="mt-16 text-center">
          <h3 className="text-2xl font-headline font-bold">Need a Quick Summary?</h3>
          <p className="mt-2 text-muted-foreground">Let AI summarize my expertise for you.</p>
          <Button onClick={handleGenerateSummary} disabled={isLoading} className="mt-4">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate AI Summary
              </>
            )}
          </Button>

          {summary && (
             <Alert className="mt-8 text-left max-w-3xl mx-auto bg-primary/5 border-primary/20">
              <Wand2 className="h-4 w-4 !text-primary" />
              <AlertTitle className="font-bold text-primary">AI Generated Summary</AlertTitle>
              <AlertDescription className="text-foreground/80">
                {summary}
              </AlertDescription>
            </Alert>
          )}
      </div>
    </section>
  );
};

export default Skills;
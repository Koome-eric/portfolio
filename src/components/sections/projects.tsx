import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github } from "lucide-react";

const Projects = () => {
  return (
    <section id="projects" className="container py-24 sm:py-32">
      <div className="text-center">
        <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
          Featured Projects
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          A selection of projects that showcase my skills.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
        {projects.map((project) => {
          const image = PlaceHolderImages.find(
            (img) => img.id === project.imageUrl
          );
          return (
            <Card key={project.title} className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col">
              {image && (
                <div className="aspect-video overflow-hidden">
                    <Image
                        src={image.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        data-ai-hint={image.imageHint}
                        className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                    />
                </div>
              )}
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                  <Link href={project.githubUrl} target="_blank">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href={project.demoUrl} target="_blank">
                    Live Demo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;

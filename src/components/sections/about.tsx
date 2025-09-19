import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { professionalData } from "@/lib/data";
import { Download, Mail, MapPin, Phone } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
            {professionalData.about}
          </p>
          <Button size="lg" asChild className="mt-8">
            {/* Link to Resume.pdf in /public folder */}
                <a href="/pdf/Resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
          </Button>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <p>{professionalData.location}</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <a href={`mailto:${professionalData.email}`} className="hover:text-primary transition-colors break-all">
                {professionalData.email}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <a href={`tel:${professionalData.phone}`} className="hover:text-primary transition-colors">
                {professionalData.phone}
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;

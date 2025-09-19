"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { professionalData } from "@/lib/data";
import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background text-foreground"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute inset-0 animated-gradient -z-10"
      />

      <div className="container relative pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-tight text-foreground">
              {professionalData.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl md:text-2xl font-light max-w-2xl text-muted-foreground">
              {professionalData.tagline}
            </p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                <a href="#contact">Hire Me</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-background/20 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground shadow-lg transition-transform hover:scale-105"
              >
                {/* Link to Resume.pdf in /public folder */}
                <a href="/pdf/Resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
            className="flex justify-center"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 rounded-full animated-gradient p-1.5 shadow-2xl">
                <div className="bg-background rounded-full w-full h-full p-2">
                  <Image
                    src="/profile.jpeg"
                    alt="Eric Koome Profile"
                    width={400}
                    height={400}
                    priority
                    className="rounded-full aspect-square object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

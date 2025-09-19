"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigationLinks, professionalData } from "@/lib/data";
import { Logo } from "@/components/icons";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-in-out",
        scrolled ? "bg-card/80 shadow-md backdrop-blur-lg" : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-lg hidden sm:inline">{professionalData.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
            <div className="hidden md:block">
                <Button asChild>
                    <a href="#contact">Hire Me</a>
                </Button>
            </div>
            <ThemeToggle />
            <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                    <Logo className="h-8 w-8 text-primary" />
                    <span>Menu</span>
                    </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-6 mt-8">
                    {navigationLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="text-lg font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                        {link.label}
                    </Link>
                    ))}
                    <Button asChild size="lg" onClick={closeMobileMenu} className="mt-4">
                    <a href="#contact">Hire Me</a>
                    </Button>
                </nav>
                </SheetContent>
            </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

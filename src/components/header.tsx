"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#lessons", label: "Lessons" },
];

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "on-dark fixed inset-x-0 top-0 z-50 border-b text-foreground transition-colors duration-300",
        isScrolled ? "border-border bg-background" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="#home" aria-label="MADJO home">
          <Image src="/images/logo-light.png" width={297} height={84} alt="MADJO, The Music Nexus" className="h-auto w-[150px]" priority />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base underline-offset-8 transition-colors hover:text-accent hover:underline"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="h-11 px-6 text-base font-bold">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </nav>
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-11 w-11 lg:hidden [&_svg]:size-6">
              <Menu />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="on-dark border-border text-foreground">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
            <nav aria-label="Mobile" className="mt-12 flex flex-col">
              {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-border py-5 font-headline text-2xl transition-colors hover:text-accent"
                  onClick={() => setIsSheetOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

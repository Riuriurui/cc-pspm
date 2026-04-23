"use client";

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { siteConfig } from "@/content/config";
import { useState, useEffect } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight hover:text-accent-purple transition-colors"
        >
          {siteConfig.name}
        </Link>

        <div className="flex items-center gap-1 md:gap-2">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground px-3 py-1 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}

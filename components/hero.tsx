import { siteConfig } from "@/content/config";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-24 pb-16">
      <div className="max-w-6xl mx-auto w-full flex flex-col justify-center flex-1">
        {/* Label */}
        <p
          className="text-xs tracking-[0.18em] uppercase text-accent-purple font-medium mb-10 md:mb-14 animate-fade-up"
          style={{ animationDelay: "100ms" }}
        >
          {siteConfig.hero.label}
        </p>

        {/* Quote */}
        <blockquote
          className="font-garamond text-[clamp(1.75rem,4.5vw,4rem)] leading-[1.2] text-foreground max-w-5xl animate-fade-up"
          style={{ animationDelay: "250ms" }}
        >
          {siteConfig.hero.quote}
        </blockquote>

        {/* Scroll hint */}
        <div
          className="mt-16 md:mt-20 flex items-center gap-3 animate-fade-up"
          style={{ animationDelay: "500ms" }}
        >
          <div className="w-8 h-px bg-border" />
          <span className="text-xs text-muted-foreground tracking-widest uppercase">
            Scroll
          </span>
        </div>
      </div>

      {/* Subtle decorative element */}
      <div
        className="absolute right-0 top-1/4 w-px h-48 bg-gradient-to-b from-transparent via-border to-transparent hidden lg:block animate-fade-in"
        style={{ animationDelay: "800ms" }}
      />
    </section>
  );
}

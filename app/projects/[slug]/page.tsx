import { notFound } from "next/navigation";
import Link from "next/link";
import { getEntry, getAllSlugs } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { MarkdownContent } from "@/components/markdown-content";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry("projects", slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — Philipp Schilling`,
    description: entry.description,
  };
}

export default async function ProjectEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getEntry("projects", slug);
  if (!entry) notFound();

  return (
    <div>
      <Nav />
      <main className="max-w-3xl mx-auto px-6 md:px-10 pt-32 pb-24">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 2L3 7l5 5" />
            <line x1="3" y1="7" x2="12" y2="7" />
          </svg>
          Projects
        </Link>

        {/* Header */}
        <header className="mb-12">
          <p className="text-xs tracking-[0.18em] uppercase text-accent-purple font-medium mb-3">
            {entry.type ?? "Project"}
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight leading-tight mb-4">
            {entry.title}
          </h1>
          <p className="text-muted-foreground mb-6">{entry.period}</p>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-normal rounded-full bg-surface border-0 text-muted-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        {/* Divider */}
        <div className="border-t border-border mb-12" />

        {/* Content */}
        <MarkdownContent content={entry.content} />
      </main>
      <Footer />
    </div>
  );
}

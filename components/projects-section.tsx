import { getProjectEntries } from "@/lib/content";
import { EntryCard } from "./entry-card";
import { SectionHeader } from "./section-header";

export function ProjectsSection() {
  const entries = getProjectEntries();

  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-6 md:px-10 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Side work"
          heading="Projects"
          subtext="Personal explorations at the intersection of product thinking, AI, and code."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {entries.map((entry) => (
            <EntryCard key={entry.slug} entry={entry} basePath="projects" />
          ))}
        </div>
      </div>
    </section>
  );
}

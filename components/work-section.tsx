import { getWorkEntries } from "@/lib/content";
import { EntryCard } from "./entry-card";
import { SectionHeader } from "./section-header";

export function WorkSection() {
  const entries = getWorkEntries();

  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Experience"
          heading="Work"
          subtext="Selected positions where I've shaped products, teams, and outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {entries.map((entry) => (
            <EntryCard key={entry.slug} entry={entry} basePath="work" />
          ))}
        </div>
      </div>
    </section>
  );
}

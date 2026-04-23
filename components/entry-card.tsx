import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { EntryMeta } from "@/lib/content";

type Props = {
  entry: EntryMeta;
  basePath: "work" | "projects";
};

export function EntryCard({ entry, basePath }: Props) {
  const label = basePath === "work" ? entry.company : entry.type;

  return (
    <Link
      href={`/${basePath}/${entry.slug}`}
      className="group block rounded-2xl border border-border bg-card p-7 md:p-8 hover:border-accent-purple/40 hover:shadow-lg hover:shadow-accent-purple/5 transition-all duration-300"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
            {label}
          </p>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-accent-purple transition-colors leading-snug">
            {entry.title}
          </h3>
        </div>
        <span className="flex-shrink-0 text-xs text-muted-foreground mt-1 whitespace-nowrap">
          {entry.period}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
        {entry.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {entry.tags.slice(0, 4).map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-surface text-muted-foreground border-0"
          >
            {tag}
          </Badge>
        ))}
        {entry.tags.length > 4 && (
          <Badge
            variant="secondary"
            className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-surface text-muted-foreground border-0"
          >
            +{entry.tags.length - 4}
          </Badge>
        )}
      </div>

      {/* Read more arrow */}
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground group-hover:text-accent-purple transition-colors">
        <span>Read more</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
        >
          <path
            d="M2 6h8M6 2l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Link>
  );
}

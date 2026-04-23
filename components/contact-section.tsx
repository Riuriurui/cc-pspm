import { siteConfig } from "@/content/config";

export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.18em] uppercase text-accent-purple font-medium mb-4">
          Contact
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
          {contact.heading}
        </h2>
        <p className="text-muted-foreground text-base max-w-xl mb-12">
          {contact.subtext}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-accent-purple hover:text-accent-purple transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Email me
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-accent-purple hover:text-accent-purple transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

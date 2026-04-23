type Props = {
  label: string;
  heading: string;
  subtext?: string;
};

export function SectionHeader({ label, heading, subtext }: Props) {
  return (
    <div className="mb-12 md:mb-14">
      <p className="text-xs tracking-[0.18em] uppercase text-accent-purple font-medium mb-4">
        {label}
      </p>
      <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
        {heading}
      </h2>
      {subtext && (
        <p className="mt-3 text-muted-foreground text-base max-w-2xl">
          {subtext}
        </p>
      )}
    </div>
  );
}

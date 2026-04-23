import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type EntryMeta = {
  slug: string;
  title: string;
  company?: string;
  type?: string;
  role?: string;
  period: string;
  tags: string[];
  description: string;
  order: number;
};

export type Entry = EntryMeta & {
  content: string;
};

function readEntries(dir: "work" | "projects"): EntryMeta[] {
  const fullDir = path.join(process.cwd(), "content", dir);
  if (!fs.existsSync(fullDir)) return [];

  return fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(fullDir, file), "utf-8");
      const { data } = matter(raw);
      return { slug, ...(data as Omit<EntryMeta, "slug">) };
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getWorkEntries(): EntryMeta[] {
  return readEntries("work");
}

export function getProjectEntries(): EntryMeta[] {
  return readEntries("projects");
}

export function getEntry(
  dir: "work" | "projects",
  slug: string
): Entry | null {
  const filePath = path.join(process.cwd(), "content", dir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { slug, ...(data as Omit<EntryMeta, "slug">), content };
}

export function getAllSlugs(dir: "work" | "projects"): string[] {
  const fullDir = path.join(process.cwd(), "content", dir);
  if (!fs.existsSync(fullDir)) return [];
  return fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

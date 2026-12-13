import { getCollection, type CollectionEntry } from "astro:content";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  preview: string;
}

export interface Post extends PostMeta {
  entry: CollectionEntry<"posts">;
}

export interface Category {
  name: string;
  count: number;
}

export interface Tag {
  name: string;
  count: number;
}

const PREVIEW_LENGTH = 180;

function toPlainText(markdown: string): string {
  return markdown
    .replace(/^\s*(?:import|export)\s.+$/gm, " ")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/[*_~]{1,3}/g, "")
    .replace(/\|/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function buildPreview(markdown: string): string {
  const text = toPlainText(markdown);
  if (text.length <= PREVIEW_LENGTH) return text;

  const cut = text.slice(0, PREVIEW_LENGTH);
  const sentenceEnd = Math.max(
    cut.lastIndexOf(". "),
    cut.lastIndexOf("? "),
    cut.lastIndexOf("! "),
  );

  if (sentenceEnd >= 60) {
    return cut.slice(0, sentenceEnd + 1);
  }

  const lastSpace = cut.lastIndexOf(" ");
  const trimmed =
    lastSpace > PREVIEW_LENGTH * 0.6 ? cut.slice(0, lastSpace) : cut;

  return `${trimmed.trimEnd()}…`;
}

export async function getAllPosts(): Promise<Post[]> {
  const entries = await getCollection("posts");

  return entries
    .map((entry) => {
      const body = entry.body ?? "";
      const data = entry.data;

      return {
        slug: data.slug ?? entry.id.replace(/\.mdx?$/, ""),
        title: String(data.title ?? "Untitled"),
        date: String(data.date ?? ""),
        category: String(data.category ?? "Uncategorised"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        preview: buildPreview(body),
        entry,
      } satisfies Post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getCategories(posts: PostMeta[]): Category[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllTags(posts: PostMeta[]): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort();
}

export function getPopularTags(posts: PostMeta[], limit = 12): Tag[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}

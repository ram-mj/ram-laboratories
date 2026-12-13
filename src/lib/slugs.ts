/** URL-safe slug used for category and tag routes. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Tags like "CI/CD" contain a slash, so they need a slug for routing. */
export function tagToSlug(tag: string): string {
  return slugify(tag);
}

/** Categories like "Web Development" contain spaces. */
export function categoryToSlug(category: string): string {
  return slugify(category);
}

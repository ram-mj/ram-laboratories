# Content guide

This file explains how to manage the content on your site.

---

## Blog posts

All blog posts live in `content/posts/` as Markdown (`.md`) or MDX (`.mdx`) files.

### Adding a new post

1. Create a new file in `content/posts/`, e.g. `my-new-post.md`. Use `.mdx`
   only when you need to import components or use `<Image>`.
2. Add the frontmatter and content (see the template below).
3. Save the file. The dev server will pick it up on the next page refresh -
   no restart needed.

### Post template

```markdown
---
title: "Your post title"
slug: "your-post-slug"
date: "2024-12-01"
category: "Linux"
tags: ["Proxmox VE", "TrueNAS", "Linux", "Networking"]
---

Start writing your post in Markdown here.

## Headings, lists, code blocks and more are all supported.

\`\`\`bash
systemctl status ssh
\`\`\`
```

### Frontmatter fields

| Field         | Type       | Required | Notes                                                                 |
| ------------- | ---------- | -------- | --------------------------------------------------------------------- |
| `title`       | string     | yes      | The post title.                                                       |
| `slug`        | string     | no       | URL-safe identifier; defaults to the filename. Appears as `/post/<slug>`. |
| `date`        | string     | yes      | `YYYY-MM-DD`. Used for sorting.                                       |
| `category`    | string     | yes      | Primary category; generates the `/category/<slug>` listing.           |
| `tags`        | string[]   | yes      | Tags for the post; generate `/tag/<slug>` listings.                   |

Post previews and card summaries are generated automatically from the opening
lines of the post body, so there is no excerpt field to maintain. Publishing is
immediate; there is no draft flag - keep unfinished posts out of
`content/posts/` until they are ready.

### Markdown features supported

- Headings (`#`, `##`, `###`...)
- **Bold**, *italic*, ~~strikethrough~~
- [Links](https://example.com)
- Ordered and unordered lists
- Code blocks with syntax highlighting (specify the language):

  \`\`\`powershell
  Get-Service | Where-Object Status -eq Running
  \`\`\`

- Inline `code`
- Blockquotes (`>`)
- Tables (GitHub-flavoured)
- Horizontal rules (`---`)

### Math

LaTeX math renders with KaTeX in both `.md` and `.mdx` files:

````markdown
Inline: $E = mc^2$

$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
````

### Diagrams (Mermaid)

Add a fenced `mermaid` block. The diagram is rendered in the browser by
Mermaid:

````markdown
```mermaid
graph LR
  A[Client] --> B[Firewall]
  B --> C[Server]
```
````

The Mermaid library loads only on posts that contain a diagram.

### MDX (optional)

Use `.mdx` when you want to import components or optimize an image with exact
dimensions:

````mdx
---
title: "Your post title"
slug: "your-post-slug"
date: "2024-12-01"
category: "Linux"
tags: ["Proxmox VE", "Linux"]
---

import { Image } from "astro:assets";
import dashboard from "../images/dashboard.webp";

<Image src={dashboard} alt="Dashboard" width={640} />
````

Everything that works in `.md` also works in `.mdx`. The frontmatter and URL
rules are identical.

---

## Images and files

### Post images

Put images for your posts in `content/images/`.

Reference them from a post with a relative path. From a post in
`content/posts/`, use `../images/`:

```markdown
![Proxmox network diagram](../images/proxmox-network.png)
```

Astro optimizes these images at build time (resizing, WebP output and hashed
filenames), so keep the original source quality in `content/images/`.

You can also keep an image next to a post with your own subfolder if you prefer,
e.g. `content/posts/images/`, and link it as `images/name.png`.

**Raw HTML `<img>` tags are not optimized.** A relative path in raw HTML is
copied as-is and breaks after the build. Use the Markdown syntax above, or an
imported Astro `<Image>` in an `.mdx` file when you need exact dimensions:

````mdx
import { Image } from "astro:assets";
import dashboard from "../images/dashboard.webp";

<Image src={dashboard} alt="Dashboard" width={300} />
````

### Other files (PDFs, archives, configs)

Put downloadable files in `public/files/` and link to them with an absolute
path:

```markdown
[Download the checklist](/files/network-checklist.pdf)
```

Files in `public/` are served as-is with a stable URL. Do **not** put them in
`content/files/` - Astro only processes images inside Markdown, so a relative
link to a file outside `public/` will be broken after the build.

### Post cover images

There is no cover image frontmatter field. If you want an image at the top of a
post, add it as the first line of the body:

```markdown
![Cover image](../images/my-cover.png)
```

---

## Profile, About, Certifications, Contact

All personal content lives in `src/content/profile.ts`. Edit the exported
constants to update:

- `profile` - name, role, bio, location, email and social links
- `skills` - skill groups shown on the About page
- `experience` - work history timeline on the About page
- `certifications` - cards in the About page credentials section

Save the file and the site updates on the next refresh.

---

## Theme and styling

The site uses a clean, minimalist white theme defined in
`src/styles/globals.css`. To adjust:

- **Colors**: edit the CSS custom properties in `:root` (e.g. `--background`,
  `--foreground`, `--border`).
- **Fonts**: edit `src/layouts/Layout.astro` and the font variables in
  `src/styles/globals.css` (currently Inter, Plus Jakarta Sans and Geist Mono
  are self-hosted through Fontsource).
- **Article typography**: edit the `.prose-article` rules in `globals.css`.

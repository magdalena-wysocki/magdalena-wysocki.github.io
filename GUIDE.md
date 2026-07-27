<!-- markdownlint-disable MD031 MD032 MD060 -->

# Personal Website — Setup & Publishing Guide

A step-by-step guide to personalizing, running, and deploying your website.

---

## Prerequisites

- [Node.js 18+](https://nodejs.org/) installed on your machine
- A terminal / command prompt

---

## Step 1 — Install dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This installs Next.js, React, Tailwind CSS, and all other packages.

---

## Step 2 — Add your personal info

Open **`src/data/profile.ts`** and fill in every field:

| Field | What to put |
|---|---|
| `name` | Your full name (used in the nav, hero, and to bold your name in paper author lists) |
| `title` | e.g. "PhD Student" or "PhD Candidate" |
| `institution` | Your university name |
| `department` | Your department |
| `advisor` | Your advisor's full name with title |
| `email` | Your academic email |
| `shortBio` | 1–2 sentence bio shown in the hero and page meta |
| `bio` | Longer bio shown on the About page — use blank lines between paragraphs |
| `links.*` | Paste in your full URLs; leave as `""` to hide a link |
| `researchInterests` | 3–5 short phrases shown as tags |
| `news` | Recent updates, newest first |

---

## Step 3 — Add your photo

1. Save a square photo as **`public/profile.jpg`** (at least 400×400 px, JPG or PNG)
2. In `src/data/profile.ts`, change:
   ```ts
   photo: "",
   ```
   to:
   ```ts
   photo: "/profile.jpg",
   ```

Until you do this, the site shows a placeholder with your initial.

---

## Step 4 — Add your CV

1. Export your CV as a PDF
2. Save it as **`public/cv.pdf`**
3. The "CV" button in the hero and About page will automatically link to it

---

## Step 5 — Add your papers

Open **`src/data/papers.ts`**. Each paper is an object in the `papers` array.

**For each paper:**

1. Copy the template object and fill in:
   - `slug` — a unique URL-safe ID, e.g. `"attention-is-all-you-need-2017"`
   - `title` — exact title
   - `authors` — list all authors; your name **must match `profile.name` exactly** to be highlighted bold
   - `venue` / `venueShort` — e.g. `"Neural Information Processing Systems"` / `"NeurIPS 2024"`
   - `year` — publication year
   - `abstract` — copy from the paper
   - `tags` — 2–4 topic tags
   - `links` — paste any URLs you have (omit fields you don't have)
   - `featured: true` — set for papers you want on the home page

2. For the teaser figure:
   - Create folder `public/papers/<slug>/`
   - Save the teaser image as `public/papers/<slug>/teaser.png`
   - Set `figure: "/papers/<slug>/teaser.png"` in the paper object

**Example:**
```ts
{
  slug: "my-cvpr-paper-2025",
  title: "My CVPR Paper Title",
  authors: ["Your Name", "Alice Smith", "Bob Jones"],
  venue: "Conference on Computer Vision and Pattern Recognition (CVPR)",
  venueShort: "CVPR 2025",
  year: 2025,
  abstract: "We propose...",
  tags: ["Computer Vision", "3D"],
  links: {
    paper: "https://openaccess.thecvf.com/...",
    arxiv: "https://arxiv.org/abs/...",
    code: "https://github.com/yourname/repo",
  },
  figure: "/papers/my-cvpr-paper-2025/teaser.png",
  featured: true,
}
```

---

## Step 6 — Add blog posts

Blog posts now live in `content/posts/` as Markdown files.

1. Create a new file like `content/posts/my-first-post.md`
2. Add frontmatter at the top:
   ```md
   ---
   title: My First Post
   date: 2026-07-27
   description: A short summary for the blog index.
   tags:
     - research
     - notes
   ---
   ```
3. Write the post body in normal Markdown below the frontmatter
4. Use the filename as the slug. `my-first-post.md` becomes `/blog/my-first-post`

---

## Step 7 — Preview locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Changes to `src/data/profile.ts` and `src/data/papers.ts` hot-reload instantly.

---

## Step 8 — Deploy to Vercel (recommended, free)

Vercel is the easiest way to publish a Next.js site. It takes about 5 minutes.

1. Push your project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   # create a repo on github.com, then:
   git remote add origin https://github.com/yourusername/personal-website.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign up / log in with your GitHub account

3. Click **"Add New Project"** → import your GitHub repo

4. Keep all settings as defaults and click **"Deploy"**

5. Your site is live at `https://your-repo-name.vercel.app` in ~1 minute

**Future updates:** push to `main` on GitHub → Vercel auto-redeploys in seconds.

---

## Step 9 — Custom domain (optional)

To use `yourname.com` instead of `*.vercel.app`:

1. Buy a domain at [Namecheap](https://namecheap.com), [Squarespace Domains](https://domains.squarespace.com), or similar (~$12/year for `.com`)
2. In your Vercel project dashboard → **Settings → Domains**
3. Add your domain and follow the DNS instructions Vercel provides
4. DNS propagation takes up to 24 hours (usually faster)

**Common academic domain patterns:**
- `firstname.lastname.com`
- `firstnamelastname.github.io` (GitHub Pages option below)
- `lastname-lab.com` (if you have a group site later)

---

## Alternative: Deploy to GitHub Pages

If you prefer to keep everything on GitHub:

1. Install the GitHub Pages export package:
   ```bash
   npm install --save-dev @next/export
   ```

2. In `next.config.mjs`, add:
   ```js
   const nextConfig = {
     output: "export",
     basePath: "/your-repo-name", // only if not using custom domain
   };
   ```

3. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./out
   ```

4. In your GitHub repo → **Settings → Pages** → set source to **gh-pages branch**

> **Note:** Vercel is simpler and faster; use GitHub Pages if you want zero external services.

---

## File reference

| File | Purpose |
|---|---|
| `src/data/profile.ts` | Your name, bio, photo path, links, news |
| `src/data/papers.ts` | All your papers — add one object per paper |
| `content/posts/*.md` | Blog posts written in Markdown |
| `public/profile.jpg` | Your profile photo |
| `public/cv.pdf` | Your CV |
| `public/papers/<slug>/teaser.png` | Teaser figure for each paper |
| `src/app/page.tsx` | Home page layout |
| `src/app/about/page.tsx` | About page layout |
| `src/app/research/page.tsx` | Full publications list |
| `src/app/research/[slug]/page.tsx` | Individual paper page |
| `src/components/Nav.tsx` | Navigation bar |
| `src/components/PaperCard.tsx` | Paper card shown in lists |

---

## Checklist before going live

- [ ] Filled in `src/data/profile.ts` completely
- [ ] Added profile photo to `public/profile.jpg`
- [ ] Updated `profile.photo` to `"/profile.jpg"`
- [ ] Added CV to `public/cv.pdf`
- [ ] Added all papers to `src/data/papers.ts`
- [ ] Added teaser figures for papers
- [ ] Ran `npm run build` locally with no errors
- [ ] Pushed to GitHub and deployed to Vercel
- [ ] (Optional) Set up custom domain

import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export interface Post {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  content: string;
}

const postsDirectory = path.join(process.cwd(), "content/posts");

function normalizeTags(tags: unknown): string[] {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

function parsePost(fileName: string, source: string): Post {
  const { data, content } = matter(source);
  const slug = path.parse(fileName).name;
  const title = typeof data.title === "string" ? data.title.trim() : "";
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : typeof data.date === "string"
        ? data.date.trim()
        : "";
  const description =
    typeof data.description === "string" ? data.description.trim() : "";

  if (!title || !date || !description) {
    throw new Error(
      `Post "${fileName}" is missing required frontmatter fields. Add title, date, and description.`
    );
  }

  return {
    slug,
    title,
    date,
    description,
    tags: normalizeTags(data.tags),
    content: content.trim(),
  };
}

async function readPostFile(fileName: string): Promise<Post> {
  const filePath = path.join(postsDirectory, fileName);
  const source = await fs.readFile(filePath, "utf8");
  return parsePost(fileName, source);
}

export const getAllPosts = cache(async (): Promise<Post[]> => {
  const entries = await fs.readdir(postsDirectory, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name);

  const posts = await Promise.all(files.map(readPostFile));

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
});

export const getPostSlugs = cache(async (): Promise<{ slug: string }[]> => {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
});

export const getPostBySlug = cache(
  async (slug: string): Promise<Post | undefined> => {
    const posts = await getAllPosts();
    return posts.find((post) => post.slug === slug);
  }
);
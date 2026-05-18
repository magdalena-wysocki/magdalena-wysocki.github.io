export interface Post {
  slug: string;
  title: string;
  date: string; // ISO 8601, e.g. "2025-03-15"
  description: string;
  tags: string[];
  // Each element renders as a separate paragraph.
  // Start an element with "## " for a heading, "- " lines become a bullet list.
  content: string[];
}

export const posts: Post[] = [
  {
    slug: "example-post",
    title: "An Example Blog Post",
    date: "2025-03-15",
    description: "A short description of what this post is about.",
    tags: ["research", "notes"],
    content: [
      "This is the opening paragraph of your blog post. Replace this with your own writing.",
      "## A Section Heading",
      "You can break your post into sections using headings. Each string in the content array becomes either a paragraph or a heading.",
      "Add as many paragraphs as you need by appending more strings to the array in src/data/posts.ts.",
    ],
  },
];

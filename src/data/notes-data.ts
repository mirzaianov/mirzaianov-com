import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { rehypePrettyCode } from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export const NOTES_DATA = {
  pageBadge: "Notes",
  pageTitle: "Browse my notes",
};

const getMDXFiles = (dir: string) =>
  fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");

const markdownToHTML = async (markdown: string) => {
  const p = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: "andromeeda",
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(markdown);

  return p.toString();
};

export const getPost = async (slug: string) => {
  const filePath = path.join("content", `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data: metadata } = matter(source);
  const content = await markdownToHTML(rawContent);

  return {
    source: content,
    metadata,
    slug,
  };
};

const getAllPosts = (dir: string) => {
  const mdxFiles = getMDXFiles(dir);

  return Promise.all(
    mdxFiles.map(async (file) => {
      const slug = path.basename(file, path.extname(file));
      const { metadata, source } = await getPost(slug);

      return {
        metadata,
        slug,
        source,
      };
    })
  );
};

export const getNotesPosts = () =>
  getAllPosts(path.join(process.cwd(), "content"));

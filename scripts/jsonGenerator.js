import fs from "node:fs";
import path from "node:path";
import { slug as slugify } from "github-slugger";
import matter from "gray-matter";

const JSON_FOLDER = "./.json";
const BLOG_FOLDER = "src/content/blog";
const BLOG_DE_FOLDER = "src/content/blog-de";

// get data from markdown
const getData = (folder, groupDepth, slugPrefix = "", rootFolder = folder) => {
  const getPath = fs.readdirSync(folder);
  const removeIndex = getPath.filter((item) => !item.startsWith("-"));

  const getPaths = removeIndex.flatMap((filename) => {
    const filepath = path.join(folder, filename);
    const stats = fs.statSync(filepath);
    const isFolder = stats.isDirectory();

    if (isFolder) {
      return getData(filepath, groupDepth, slugPrefix, rootFolder);
    } else if (filename.endsWith(".md") || filename.endsWith(".mdx")) {
      const file = fs.readFileSync(filepath, "utf-8");
      const { data, content } = matter(file);
      const pathParts = filepath.split(path.sep);
      const relative = path
        .relative(rootFolder, filepath)
        .replace(/\\/g, "/")
        .replace(/\.[^/.]+$/, "");
      const slug =
        data.slug ||
        slugPrefix +
          relative
            .split("/")
            .map((part) => slugify(part))
            .join("/");

      return {
        group: pathParts[groupDepth],
        slug: slug,
        frontmatter: data,
        content: content,
      };
    } else {
      return [];
    }
  });

  return getPaths.filter((page) => !page.frontmatter?.draft && page);
};

try {
  if (!fs.existsSync(JSON_FOLDER)) {
    fs.mkdirSync(JSON_FOLDER);
  }

  const english = getData(BLOG_FOLDER, 2, "blog/").map((post) => ({
    ...post,
    group: "blog",
  }));
  const german = fs.existsSync(BLOG_DE_FOLDER)
    ? getData(BLOG_DE_FOLDER, 2, "de/blog/").map((post) => ({
        ...post,
        group: "blog",
      }))
    : [];

  fs.writeFileSync(
    `${JSON_FOLDER}/posts.json`,
    JSON.stringify([...english, ...german]),
  );

  const postsPath = new URL(`../${JSON_FOLDER}/posts.json`, import.meta.url);
  const posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  fs.writeFileSync(`${JSON_FOLDER}/search.json`, JSON.stringify(posts));
} catch (err) {
  console.error(err);
}

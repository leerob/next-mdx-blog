import fs from 'fs';
import path from 'path';

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  blogTitle?: string;
  blogDescription?: string;
};

export type BlogPost = {
  metadata: Metadata;
  slug: string;
  blogSlug: string;
  tweetIds: string[];
  content: string;
};

export type BlogCollection = {
  slug: string;
  title: string;
  description: string;
  posts: BlogPost[];
};

function parseFrontmatter(fileContent: string) {
  let frontmatterRegex = /^---\s*([\s\S]*?)\s*---/;
  let match = frontmatterRegex.exec(fileContent);
  if (!match) {
    throw new Error('MDX post is missing its frontmatter.');
  }

  let frontMatterBlock = match[1];
  let content = fileContent.replace(frontmatterRegex, '').trim();
  let frontMatterLines = frontMatterBlock.trim().split('\n');
  let metadata: Partial<Metadata> = {};

  frontMatterLines.forEach((line) => {
    let [key, ...valueArr] = line.split(': ');
    let value = valueArr.join(': ').trim();
    value = value.replace(/^['"](.*)['"]$/, '$1');
    metadata[key.trim() as keyof Metadata] = value;
  });

  return { metadata: metadata as Metadata, content };
}

function getMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    let entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return getMDXFiles(entryPath);
    }

    return entry.isFile() && path.extname(entry.name) === '.mdx'
      ? [entryPath]
      : [];
  });
}

function readMDXFile(filePath: string) {
  let rawContent = fs.readFileSync(filePath, 'utf-8');
  return parseFrontmatter(rawContent);
}

function extractTweetIds(content: string) {
  let tweetMatches = content.match(/<StaticTweet\sid="[0-9]+"\s\/>/g);
  return tweetMatches?.map((tweet) => tweet.match(/[0-9]+/g)![0]) || [];
}

export function getBlogPosts(): BlogPost[] {
  let contentDir = path.join(process.cwd(), 'content');

  return getMDXFiles(contentDir).map((filePath) => {
    let { metadata, content } = readMDXFile(filePath);
    let relativeDirectory = path.relative(contentDir, path.dirname(filePath));
    let blogSlug = relativeDirectory
      ? relativeDirectory.split(path.sep)[0]
      : 'notes';

    return {
      metadata,
      slug: path.basename(filePath, path.extname(filePath)),
      blogSlug,
      tweetIds: extractTweetIds(content),
      content,
    };
  });
}

export function getBlogCollections(): BlogCollection[] {
  let collections = new Map<string, BlogCollection>();

  for (let post of getBlogPosts()) {
    let collection = collections.get(post.blogSlug);
    if (!collection) {
      collection = {
        slug: post.blogSlug,
        title: post.blogSlug
          .split(/[-_]/)
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' '),
        description: '',
        posts: [],
      };
      collections.set(post.blogSlug, collection);
    }

    collection.title = post.metadata.blogTitle || collection.title;
    collection.description =
      post.metadata.blogDescription || collection.description;
    collection.posts.push(post);
  }

  return Array.from(collections.values())
    .map((collection) => ({
      ...collection,
      posts: collection.posts.sort(
        (a, b) =>
          new Date(b.metadata.publishedAt).getTime() -
          new Date(a.metadata.publishedAt).getTime()
      ),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

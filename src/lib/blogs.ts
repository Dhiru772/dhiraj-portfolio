import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const blogsDirectory = path.resolve(process.cwd(), 'content/blogs');
const SAFE_BLOG_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isSafeBlogSlug(slug: string): boolean {
  return SAFE_BLOG_SLUG.test(slug);
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  coverImage: string;
  content: string;
}

// Get all posts sorted by date descending
export function getAllBlogPosts(): BlogPost[] {
  // Check if directory exists
  if (!fs.existsSync(blogsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(blogsDirectory);
  
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Parse metadata section
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || 'Untitled Post',
        date: data.date || '',
        excerpt: data.excerpt || '',
        tags: data.tags || [],
        coverImage: data.coverImage || '',
        content: content,
      };
    });

  // Sort posts by date
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Get single post by slug
export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    if (!isSafeBlogSlug(slug)) {
      return null;
    }

    const fullPath = path.resolve(blogsDirectory, `${slug}.md`);
    const relativePath = path.relative(blogsDirectory, fullPath);
    if (
      relativePath.startsWith('..') ||
      path.isAbsolute(relativePath) ||
      relativePath.includes(path.sep)
    ) {
      return null;
    }

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || 'Untitled Post',
      date: data.date || '',
      excerpt: data.excerpt || '',
      tags: data.tags || [],
      coverImage: data.coverImage || '',
      content: content,
    };
  } catch (error) {
    console.error(`Error reading blog post ${slug}:`, error);
    return null;
  }
}

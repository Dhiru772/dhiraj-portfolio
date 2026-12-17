import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blogs";
import { formatDate, readingTime, renderMarkdown } from "@/lib/markdown";
import CommentSection from "@/app/components/CommentSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export default async function WritingPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const posts = getAllBlogPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  const next = index > 0 ? posts[index - 1] : undefined;
  const previous = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

  return (
    <article className="pt-24 md:pt-32">
      <header className="shell">
        <Link
          href="/writing"
          className="t-mono group inline-flex items-center gap-2 text-muted transition-colors hover:text-ember"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Writing
        </Link>

        <div className="t-mono mt-10 flex flex-wrap items-center gap-3 text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime(post.content)} min read</span>
        </div>

        <h1 className="t-h1 mt-5 max-w-3xl text-balance">{post.title}</h1>

        {post.excerpt && (
          <p className="t-lead mt-6 max-w-2xl italic text-muted">{post.excerpt}</p>
        )}
      </header>

      <div className="shell pb-8 pt-14">
        <div
          className="prose-fog mx-auto max-w-[66ch]"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        <div className="mx-auto mt-16 max-w-[66ch] border-t border-line pt-6">
          <p className="t-mono text-muted">{post.tags.join(" · ")}</p>
        </div>

        <div className="mx-auto max-w-[66ch]">
          <CommentSection slug={slug} />
        </div>
      </div>

      <nav className="shell pb-24 md:pb-32" aria-label="More writing">
        <div className="grid gap-px border-t border-line pt-8 sm:grid-cols-2">
          {previous ? (
            <Link href={`/writing/${previous.slug}`} className="group block py-4 pr-6">
              <span className="t-label">Previous</span>
              <span className="t-h3 mt-2 block transition-colors group-hover:text-ember">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/writing/${next.slug}`} className="group block py-4 sm:text-right">
              <span className="t-label">Next</span>
              <span className="t-h3 mt-2 block transition-colors group-hover:text-ember">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}

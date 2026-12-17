import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blogs";
import { formatDate, readingTime } from "@/lib/markdown";
import Reveal from "../components/site/Reveal";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on software, databases, and the ideas that hang around them — by Dhiraj Sharma.",
};

export default function WritingIndex() {
  const posts = getAllBlogPosts();

  return (
    <div className="pt-32 md:pt-40">
      <section className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">Writing</p>
            <p className="t-mono text-muted">
              Index — {String(posts.length).padStart(2, "0")}
            </p>
          </div>
          <h1 className="t-h1 mt-8 max-w-3xl">
            Notes on software, and the ideas that hang around it.
          </h1>
          <p className="t-lead mt-6 max-w-xl italic text-muted">
            Mostly things I had to work out for myself. Occasionally things I am still
            working out.
          </p>
        </Reveal>
      </section>

      <section className="shell pb-24 pt-16 md:pb-32">
        {posts.length === 0 ? (
          <p className="t-body border-t border-line pt-10">
            Nothing published yet. The first one is being written.
          </p>
        ) : (
          <div className="border-t border-line">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 60}>
                <Link
                  href={`/writing/${post.slug}`}
                  className="group grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
                >
                  <span className="t-mono pt-1 text-muted md:col-span-2">
                    {formatDate(post.date)}
                  </span>

                  <div className="md:col-span-7">
                    <h2 className="t-h3 text-text transition-colors group-hover:text-ember">
                      {post.title}
                    </h2>
                    <p className="t-note mt-2 max-w-xl">{post.excerpt}</p>
                    <p className="t-mono mt-3 text-[0.6875rem] text-muted">
                      {post.tags.join(" · ")}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    <span className="t-mono text-muted">
                      {readingTime(post.content)} min read
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

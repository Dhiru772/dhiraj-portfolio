import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { formatDate, renderMarkdown } from "@/lib/markdown";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.excerpt,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

export default async function WorkCaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="pt-32 md:pt-40">
      <header className="shell">
        <Link
          href="/work"
          className="t-mono group inline-flex items-center gap-2 text-muted transition-colors hover:text-ember"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          Work
        </Link>

        <div className="t-mono mt-10 flex flex-wrap items-center gap-3 text-muted">
          <span>{formatDate(project.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{project.status}</span>
          {project.badge && (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.badge}</span>
            </>
          )}
        </div>

        <h1 className="t-h1 mt-5 max-w-3xl text-balance">{project.title}</h1>

        {project.excerpt && (
          <p className="t-lead mt-6 max-w-2xl italic text-muted">{project.excerpt}</p>
        )}

        <div className="mt-8 flex flex-wrap gap-x-4 gap-y-1">
          {project.tags.map((tag) => (
            <span key={tag} className="t-mono text-[0.6875rem] text-muted">
              {tag}
            </span>
          ))}
        </div>
      </header>

      {project.coverImage && (
        <div className="shell-wide mt-12">
          <div className="photo relative aspect-[16/9] w-full">
            <Image
              src={project.coverImage}
              alt=""
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover saturate-[.85]"
              priority
            />
          </div>
        </div>
      )}

      <div className="shell pb-24 pt-14 md:pb-32">
        <div
          className="prose-fog mx-auto max-w-[68ch]"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(project.content) }}
        />
      </div>
    </article>
  );
}

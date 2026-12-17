import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import Reveal from "../components/site/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Software Dhiraj Sharma has built — the decisions, the trade-offs, and what broke.",
};

function yearOf(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? "" : String(parsed.getFullYear());
}

export default function WorkIndex() {
  const projects = getAllProjects();

  return (
    <div className="pt-32 md:pt-40">
      <section className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">Work</p>
            <p className="t-mono text-muted">
              Index — {String(projects.length).padStart(2, "0")}
            </p>
          </div>
          <h1 className="t-h1 mt-8 max-w-3xl">
            Things I built, and what building them taught me.
          </h1>
          <p className="t-lead mt-6 max-w-xl text-muted">
            A small number of systems, described honestly — including the parts that did not
            work the first time.
          </p>
        </Reveal>
      </section>

      <section className="shell pb-24 pt-16 md:pb-32">
        <div className="border-t border-line">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60}>
              <Link
                href={`/work/${project.slug}`}
                className="group grid gap-3 border-b border-line py-9 md:grid-cols-12 md:gap-8"
              >
                <span className="t-mono pt-1 text-muted md:col-span-2">
                  {project.badge || project.status}
                </span>

                <div className="md:col-span-7">
                  <h2 className="t-h2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember">
                    {project.title}
                  </h2>
                  <p className="t-note mt-2 max-w-xl">{project.excerpt}</p>
                </div>

                <div className="flex items-baseline gap-3 md:col-span-3 md:flex-col md:items-end md:gap-2 md:text-right">
                  <span className="t-mono text-muted">{yearOf(project.date)}</span>
                  <span className="t-mono text-[0.6875rem] text-muted">
                    {project.tags.slice(0, 3).join(" · ")}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="t-note mt-12 max-w-lg">
          I am not taking on new work right now, but I read every message and I am happy to
          talk about any of this.{" "}
          <a href="mailto:dhirajsharma9848@gmail.com" className="link-ember">
            Write to me
          </a>
          .
        </p>
      </section>
    </div>
  );
}

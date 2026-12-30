import type { Metadata } from "next";
import Link from "next/link";
import { linkGroups } from "@/content/links";
import Reveal from "../components/site/Reveal";

export const metadata: Metadata = {
  title: "Links",
  description:
    "Where to find Dhiraj Sharma online, what he makes, and the tools he reaches for.",
};

function ArrowIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-muted transition-colors group-hover:text-ember"
    >
      <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function LinksPage() {
  const total = linkGroups.reduce((count, group) => count + group.links.length, 0);

  return (
    <div className="pt-32 md:pt-40">
      <section className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">Links</p>
            <p className="t-mono text-muted">
              Index — {String(total).padStart(2, "0")}
            </p>
          </div>
          <h1 className="t-h1 mt-8 max-w-3xl">Places I keep coming back to.</h1>
          <p className="t-lead mt-6 max-w-xl italic text-muted">
            Where to find me, what to read here, and the docs I reach for most days.
          </p>
        </Reveal>
      </section>

      <section className="shell pb-24 pt-14 md:pb-32">
        <div className="space-y-16 md:space-y-20">
          {linkGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 60}>
              <div className="flex items-baseline justify-between gap-6 border-b border-line pb-4">
                <h2 className="t-label">{group.title}</h2>
                <p className="t-mono hidden text-muted sm:block">{group.note}</p>
              </div>

              <ul>
                {group.links.map((link) => {
                  const content = (
                    <>
                      <span className="md:col-span-4">
                        <span className="t-h3 inline-flex items-center gap-2.5 text-text transition-colors group-hover:text-ember">
                          {link.label}
                          {link.external && <ArrowIcon />}
                        </span>
                      </span>
                      <span className="t-note md:col-span-7">{link.note}</span>
                      <span
                        aria-hidden="true"
                        className="t-mono hidden text-muted transition-transform duration-300 group-hover:translate-x-1 md:col-span-1 md:block md:text-right"
                      >
                        →
                      </span>
                    </>
                  );

                  return (
                    <li key={link.href} className="border-b border-line">
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                        >
                          {content}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="group grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                        >
                          {content}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="t-note mt-14 max-w-lg">
          Found something worth adding to the list?{" "}
          <a href="mailto:dhirajsharma9848@gmail.com" className="link-ember">
            Send it over
          </a>
          .
        </p>
      </section>
    </div>
  );
}

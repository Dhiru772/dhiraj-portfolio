import Link from "next/link";
import { Query } from "@lucasmarkes/hairline/react";
import Reveal from "./components/site/Reveal";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[78svh] items-center pb-24 pt-32 md:pb-32">
      <div className="grid w-full items-center gap-12 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-6">
          <p className="t-label">404 — Off the trail</p>
          <h1 className="t-h1 mt-6">
            You have wandered
            <br />
            off the ridge.
          </h1>
          <p className="t-lead mt-6 max-w-md italic text-muted">
            This page is not on the map. The way back is short.
          </p>
          <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <Link
              href="/"
              className="group inline-flex items-baseline gap-2 font-serif text-lg text-text transition-colors hover:text-ember"
            >
              Back to the ridge
              <span className="text-muted transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/writing"
              className="group inline-flex items-baseline gap-2 font-serif text-lg text-text transition-colors hover:text-ember"
            >
              Read something
              <span className="text-muted transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="w-full md:col-span-5 md:col-start-8 md:ml-auto md:max-w-[430px]">
          <div className="border border-line">
            <Query
              className="w-full"
              intensity={0.55}
              label="Query: a question mark built as a bent bar over a loose ball. The hook turns toward the pointer and the ball rolls after it."
            />
            <div className="t-mono flex items-center justify-between border-t border-line px-4 py-3 text-muted">
              <span>Fig. 404 — Query</span>
              <span aria-hidden="true" className="text-ember">
                ?
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

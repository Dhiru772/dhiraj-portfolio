import Link from "next/link";
import Reveal from "../site/Reveal";

const DOORS = [
  {
    href: "/work",
    index: "01",
    title: "Work",
    note: "Systems I built, the decisions behind them, and what broke.",
  },
  {
    href: "/writing",
    index: "02",
    title: "Writing",
    note: "Notes on software, and the occasional idea that will not leave.",
  },
  {
    href: "/listen",
    index: "03",
    title: "Listening",
    note: "One original song, and something to play depending on your mood.",
  },
];

export default function Doors() {
  return (
    <section className="shell pb-24 md:pb-32">
      <Reveal>
        <p className="t-label">02 — Three doors</p>
      </Reveal>

      <div className="mt-8 border-t border-line">
        {DOORS.map((door, i) => (
          <Reveal key={door.href} delay={i * 60}>
            <Link
              href={door.href}
              className="group grid items-baseline gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-6 md:py-9"
            >
              <span className="t-mono text-muted md:col-span-1">{door.index}</span>
              <span className="t-h2 text-text transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember md:col-span-4">
                {door.title}
              </span>
              <span className="t-note md:col-span-5">{door.note}</span>
              <span className="hidden text-right text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember md:col-span-2 md:block">
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

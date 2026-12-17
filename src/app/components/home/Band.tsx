import Image from "next/image";
import Link from "next/link";
import { now } from "@/content/now";

export default function Band() {
  return (
    <section className="relative border-y border-line bg-surface/40">
      <div className="grid md:grid-cols-2">
        <div className="photo relative min-h-[44svh] md:min-h-[72svh]">
          <Image
            src="/images/ridge.jpg"
            alt="A pine ridge above the valley, late light"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="warm object-cover"
            style={{ objectPosition: "50% 55%" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-surface" />
          <p className="plate-meta absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
            The ridge above the valley — the long way home
          </p>
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 md:px-12 md:py-20 lg:px-20">
          <div className="flex items-baseline justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">03 — Now</p>
            <p className="t-mono text-muted">Updated {now.updated}</p>
          </div>

          <dl className="mt-8 space-y-6">
            {now.items.map((item) => (
              <div key={item.label} className="grid gap-1 sm:grid-cols-12 sm:gap-6">
                <dt className="t-label sm:col-span-3">{item.label}</dt>
                <dd className="font-serif text-[1.05rem] leading-relaxed text-text/90 sm:col-span-9">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex items-center justify-between gap-6 border-t border-line pt-5">
            <p className="t-note max-w-[22ch]">A snapshot, not a schedule.</p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em] text-text transition-colors hover:text-ember"
            >
              More about me
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

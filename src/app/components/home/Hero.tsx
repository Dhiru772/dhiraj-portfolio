import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-night text-cream">
      <div className="hero-media absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Dhiraj standing on a ridge above Kathmandu at dusk, looking out over the valley"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "66% 45%" }}
        />
      </div>

      <div className="hero-scrim-top" aria-hidden="true" />
      <div className="hero-scrim-bottom" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="film-vignette" aria-hidden="true" />

      <div className="shell-wide relative z-10 flex h-full flex-col justify-between pb-8 pt-28 md:pb-12 md:pt-32">
        <div className="flex items-baseline justify-between gap-6">
          <p className="t-mono uppercase tracking-[0.2em] text-cream/55">Kathmandu, Nepal</p>
          <p className="t-mono uppercase tracking-[0.2em] text-cream/40">Portfolio — 2026</p>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <h1 className="t-mega text-cream">
              Dhiraj<span className="text-ember">.</span>
            </h1>
            <div className="mt-6 flex items-center gap-5 md:mt-8">
              <span className="h-px w-12 bg-ember/70" aria-hidden="true" />
              <p className="t-mono uppercase tracking-[0.22em] text-cream/55">
                Software &amp; songs · 2,410 m
              </p>
            </div>
          </div>

          <div className="md:col-span-4 md:pb-3">
            <p className="font-serif text-[1.45rem] leading-[1.25] text-cream md:text-[1.6rem]">
              I write software,
              <br />
              and sometimes songs.
            </p>
            <p className="mt-2 font-serif text-[1.1rem] italic leading-snug text-cream/55">
              Both are about structure and feeling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 rounded-full bg-cream py-1.5 pl-5 pr-1.5 text-[0.95rem] text-night transition-colors hover:bg-white"
              >
                See the work
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-cream transition-transform duration-300 group-hover:rotate-45">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/listen"
                className="group inline-flex items-center gap-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em] text-cream/60 transition-colors hover:text-cream"
              >
                Hear a song
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 border-t border-white/15 pt-5 md:mt-14">
          <p className="plate-meta">Plate 01 — The valley, from the ridge</p>
          <div className="flex items-center gap-6">
            <p className="plate-meta hidden sm:block">27.7172° N · 85.3240° E</p>
            <span className="scroll-cue" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

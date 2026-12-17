import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero relative h-[100svh] min-h-[640px] w-full overflow-hidden">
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
          <p className="t-mono hero-meta uppercase tracking-[0.2em]">Kathmandu, Nepal</p>
          <p className="t-mono hero-meta uppercase tracking-[0.2em]">Portfolio — 2026</p>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <h1 className="t-mega hero-fg">
              Dhiraj<span className="hero-accent">.</span>
            </h1>
            <div className="mt-6 flex items-center gap-5 md:mt-8">
              <span className="hero-rule h-px w-12" aria-hidden="true" />
              <p className="t-mono hero-meta uppercase tracking-[0.22em]">
                Software &amp; songs · 2,410 m
              </p>
            </div>
          </div>

          <div className="md:col-span-4 md:pb-3">
            <p className="hero-fg font-serif text-[1.45rem] leading-[1.25] md:text-[1.6rem]">
              I write software,
              <br />
              and sometimes songs.
            </p>
            <p className="hero-fg-soft mt-2 font-serif text-[1.1rem] italic leading-snug">
              Both are about structure and feeling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/work"
                className="hero-cta group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[0.95rem]"
              >
                See the work
                <span className="hero-cta-arrow flex h-9 w-9 items-center justify-center rounded-full group-hover:rotate-45">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/listen"
                className="hero-link group inline-flex items-center gap-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em]"
              >
                Hear a song
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-border mt-10 flex items-end justify-between gap-6 border-t pt-5 md:mt-14">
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

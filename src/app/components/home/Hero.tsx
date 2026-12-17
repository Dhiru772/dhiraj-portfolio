import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell-wide grid min-h-[88svh] items-center gap-14 pb-20 pt-28 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-28">
        <div className="md:col-span-7 md:pr-12">
          <p className="t-label">Kathmandu, Nepal</p>

          <h1 className="mt-6 font-serif text-[clamp(2.5rem,5.2vw,4.6rem)] font-light leading-[1.0] tracking-[-0.03em] text-text">
            I write software,
            <br />
            and sometimes songs.
          </h1>

          <p className="t-lead mt-8 max-w-sm italic text-muted">
            Both are about structure and feeling.
          </p>

          <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <Link
              href="/work"
              className="group inline-flex items-baseline gap-2 font-serif text-lg text-text transition-colors hover:text-ember"
            >
              See the work
              <span className="text-muted transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/listen"
              className="group inline-flex items-baseline gap-2 font-serif text-lg text-text transition-colors hover:text-ember"
            >
              Hear a song
              <span className="text-muted transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <figure className="relative mx-auto w-full max-w-[430px] md:max-w-[460px]">
            <div className="relative">
              {/* Low sun behind the arch */}
              <div
                aria-hidden
                className="absolute -left-5 top-[13%] h-20 w-20 rounded-full bg-ember/20 md:-left-8 md:h-24 md:w-24"
              />

              {/* Contour lines drifting off the upper right */}
              <svg
                aria-hidden
                viewBox="0 0 240 240"
                className="pointer-events-none absolute -right-12 -top-6 h-44 w-44 text-ember/40 md:-right-16 md:-top-8 md:h-56 md:w-56"
              >
                <g fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M8 146c24-66 76-116 150-128" />
                  <path d="M18 168c26-72 84-126 162-138" opacity="0.78" />
                  <path d="M32 190c28-78 92-136 174-148" opacity="0.54" />
                  <path d="M50 212c30-84 98-144 184-156" opacity="0.34" />
                </g>
              </svg>

              {/* Offset arch — the printed plate behind the photograph */}
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[3px] border border-ember/45 md:translate-x-4 md:translate-y-4"
              />

              {/* Arched photograph */}
              <div className="photo group relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[3px] border border-line shadow-[0_36px_70px_-38px_rgba(20,19,15,0.55)]">
                <Image
                  src="/images/hero.jpg"
                  alt="Dhiraj standing on a ridge above Kathmandu, looking out over the valley"
                  fill
                  priority
                  sizes="(min-width: 768px) 38vw, 92vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
                  style={{ objectPosition: "66% 45%" }}
                />

                {/* Inner hairline following the arch */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-3 rounded-t-[999px] rounded-b-[2px] border border-white/15"
                />

                {/* Ground for the caption */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,6,6,0.78)_0%,rgba(6,6,6,0.22)_27%,transparent_50%)]"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-7">
                  <div>
                    <p className="plate-meta">Plate 01 · Kathmandu</p>
                    <p className="plate-title mt-2 max-w-[13rem]">
                      The valley, from the ridge
                    </p>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border border-white/35 text-center text-white/90">
                    <span className="font-serif text-[0.95rem] leading-none">2,410</span>
                    <span className="plate-meta mt-1 text-[0.45rem] tracking-[0.18em]">m</span>
                  </div>
                </div>
              </div>
            </div>

            <figcaption className="t-mono mt-7 flex items-center gap-3 text-muted">
              <span className="inline-block h-px w-8 bg-ember" />
              27.7172° N · 85.3240° E
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

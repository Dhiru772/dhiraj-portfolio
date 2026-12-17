import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative">
      <div className="shell-wide grid min-h-[88svh] items-center gap-10 pb-16 pt-28 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-24">
        <div className="md:col-span-7 md:pr-10">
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
          <figure>
            <div className="photo relative aspect-[4/3] w-full md:aspect-[4/5]">
              <Image
                src="/images/hero.jpg"
                alt="Dhiraj standing on a ridge above Kathmandu, looking out over the valley"
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "66% 45%" }}
              />
            </div>
            <figcaption className="t-mono mt-3 text-muted">
              The valley, from the ridge
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

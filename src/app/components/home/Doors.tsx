import Image from "next/image";
import Link from "next/link";
import Reveal from "../site/Reveal";

type Door = {
  href: string;
  index: string;
  meta: string;
  title: string;
  note: string;
  image: string;
  position: string;
  contain?: boolean;
};

const DOORS: Door[] = [
  {
    href: "/writing",
    index: "01",
    meta: "Blog",
    title: "Writing",
    note: "Notes on software, and the occasional idea that will not leave.",
    image: "/images/dusk-street.jpg",
    position: "50% 42%",
  },
  {
    href: "/links",
    index: "02",
    meta: "Bookmarks",
    title: "Links",
    note: "Where to find me, and the places I keep coming back to.",
    image: "/images/patan.jpg",
    position: "55% 30%",
  },
  {
    href: "/work",
    index: "03",
    meta: "Systems",
    title: "Work",
    note: "Things I built, the decisions behind them, and what broke.",
    image: "/barber.png",
    position: "50% 40%",
    contain: true,
  },
  {
    href: "/listen",
    index: "04",
    meta: "Songs",
    title: "Listening",
    note: "One original song, and something to play depending on your mood.",
    image: "/images/song-cover.jpg",
    position: "50% 28%",
  },
];

export default function Doors() {
  return (
    <section className="shell pb-24 md:pb-36">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <p className="t-label">02 — Around the site</p>
          <p className="t-mono hidden uppercase tracking-[0.18em] text-muted sm:block">
            Writing · Links · Work · Listening
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-7">
        {DOORS.map((door, i) => (
          <Reveal key={door.href} delay={i * 90}>
            <Link href={door.href} className="group block">
              <div className="photo relative aspect-[4/5] w-full overflow-hidden rounded-[16px]">
                {door.contain ? (
                  <>
                    <Image
                      src={door.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 30vw, 92vw"
                      aria-hidden="true"
                      className="scale-125 object-cover opacity-40 blur-xl"
                    />
                    <Image
                      src={door.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 30vw, 92vw"
                      className="object-contain p-4 pb-20"
                    />
                  </>
                ) : (
                  <Image
                    src={door.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    className="warm object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                    style={{ objectPosition: door.position }}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/95 via-night/25 to-night/10" />
                <div className="pointer-events-none absolute inset-0 rounded-[16px] border border-white/10" />

                <div className="absolute inset-x-0 top-0 flex items-baseline justify-between p-5 md:p-6">
                  <span className="plate-meta">{door.index}</span>
                  <span className="plate-meta">{door.meta}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <h2 className="font-serif text-[2.1rem] font-light leading-none tracking-[-0.02em] text-cream md:text-[2.4rem]">
                    {door.title}
                  </h2>
                  <p className="mt-3 max-w-[24ch] font-sans text-[0.82rem] leading-relaxed text-cream/60">
                    {door.note}
                  </p>
                  <span className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-night">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 13L13 3M13 3H5M13 3v8" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import Reveal from "../site/Reveal";

const INTRO =
  "I started in 2023 as a student with more curiosity than sense, and I am still going. When the screen is off I am on a hill, or in a song, or reading about why people do the things they do.";

const FACTS = [
  { label: "Based", value: "Kathmandu, Nepal" },
  { label: "Studying", value: "BCA, Tribhuvan University — 2027" },
  { label: "Building with", value: "PHP, TypeScript, Postgres, Next.js" },
  { label: "Also", value: "Acoustic guitar, bad handwriting" },
];

export default function Intro() {
  return (
    <section className="shell py-24 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-7">
          <p className="t-label">01 — The short version</p>

          <p className="t-h1 mt-6 max-w-2xl text-text">
            I build web software — mostly PHP, TypeScript, and the databases underneath.
          </p>

          <p className="t-body mt-7 max-w-xl">{INTRO}</p>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="t-label mb-2">{fact.label}</dt>
                <dd className="t-note text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="md:col-span-5">
          <figure className="relative mx-auto w-full max-w-[420px] md:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[22px] border border-ember/25 md:-inset-4"
            />
            <div className="photo relative aspect-[4/5] w-full overflow-hidden rounded-[16px]">
              <Image
                src="/images/fog-lake.jpg"
                alt="Dhiraj with a cup of tea, cloud sitting on the hills behind him"
                fill
                sizes="(min-width: 768px) 34vw, 92vw"
                className="warm object-cover"
                style={{ objectPosition: "50% 38%" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <p className="plate-meta absolute inset-x-5 bottom-5">
                Above the valley — one cup of tea
              </p>
            </div>
            <figcaption className="t-mono mt-4 flex items-center justify-between text-muted">
              <span>27.7172° N · 85.3240° E</span>
              <span>1,820 m</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

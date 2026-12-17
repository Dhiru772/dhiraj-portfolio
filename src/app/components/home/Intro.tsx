import Link from "next/link";
import Reveal from "../site/Reveal";

const INTRO =
  "I build web software — mostly PHP, TypeScript, and the databases underneath. I started in 2023 as a student with more curiosity than sense, and I am still going. When the screen is off I am on a hill, or in a song, or reading about why people do the things they do.";

const FACTS = [
  { label: "Based", value: "Kathmandu, Nepal" },
  { label: "Studying", value: "BCA, Tribhuvan University — 2027" },
  { label: "Building with", value: "PHP, TypeScript, Postgres, Next.js" },
  { label: "Also", value: "Acoustic guitar, bad handwriting" },
];

export default function Intro() {
  return (
    <section className="shell py-24 md:py-32">
      <Reveal>
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-8">
          <p className="t-label md:col-span-3">01 — The short version</p>

          <p className="t-lead md:col-span-6 md:pr-8">{INTRO}</p>

          <dl className="md:col-span-3 space-y-5">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="t-label mb-1">{fact.label}</dt>
                <dd className="t-note text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

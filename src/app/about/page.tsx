import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../components/site/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Dhiraj Sharma — developer, reader, and occasional songwriter in Kathmandu, Nepal.",
};

const CHRONICLE = [
  {
    year: "2023",
    text: "Started the BCA at Tribhuvan University. Wrote my first PHP pages, and the first database table that actually made sense.",
  },
  {
    year: "2024",
    text: "Built an event management system and a barber shop platform. Learned database normalization by getting it wrong first.",
  },
  {
    year: "2026",
    text: "Working with a team, still building on the side. Wrote and recorded Sakdina ma, and started this site over from nothing.",
  },
  {
    year: "2027",
    text: "BCA, finished. What comes after is still being decided.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">About</p>
            <p className="t-mono text-muted">Kathmandu, Nepal</p>
          </div>
          <h1 className="t-h1 mt-8 max-w-3xl">
            A developer from Kathmandu, and a few other things.
          </h1>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <div className="space-y-6">
              <p className="t-lead text-text">
                I grew up in Kathmandu and have never really left the valley — though I keep
                going up the hills around it, which is the next best thing.
              </p>
              <p className="t-body">
                I write software because I like the moment a messy problem becomes a small,
                clean shape. I started with PHP and MySQL in 2023, spent a long time on
                database design, and now work across TypeScript and React when a project calls
                for it. I am finishing a BCA at Tribhuvan University.
              </p>
              <p className="t-body">
                The other half of my head is elsewhere: history, psychology, and the reasons
                people do what they do. And songs — I write them on an acoustic guitar, badly
                and slowly, and occasionally let one out.
              </p>
              <p className="t-body">
                If you want the short version: I build things, I read a lot, and I would rather
                be on a ridge than in a mall.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/work" className="link-ember t-note">
                The work
              </Link>
              <Link href="/writing" className="link-ember t-note">
                The writing
              </Link>
              <Link href="/listen" className="link-ember t-note">
                The song
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <figure>
              <div className="photo relative aspect-[4/5] w-full">
                <Image
                  src="/images/portrait.jpg"
                  alt="Dhiraj Sharma on a rooftop in Kathmandu, the Himalaya behind him"
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "50% 42%" }}
                  priority
                />
              </div>
              <figcaption className="t-mono mt-3 text-muted">
                Kathmandu, on a clear morning
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell py-24 md:py-32">
        <Reveal>
          <p className="t-label">A short chronicle</p>
          <div className="mt-8 border-t border-line">
            {CHRONICLE.map((entry) => (
              <div
                key={entry.year}
                className="grid gap-2 border-b border-line py-7 sm:grid-cols-12 sm:gap-8"
              >
                <span className="t-mono text-ember sm:col-span-2">{entry.year}</span>
                <p className="t-body sm:col-span-9">{entry.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import Image from "next/image";
import { songs } from "@/content/song";
import SongPlayer from "@/app/components/listen/SongPlayer";
import Reveal from "@/app/components/site/Reveal";

export const metadata: Metadata = {
  title: "Listening",
  description:
    "Original songs and what to play depending on your mood — by Dhiraj Sharma.",
};

function readPeaks(publicPath: string): number[] {
  try {
    const file = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
    return JSON.parse(fs.readFileSync(file, "utf8")) as number[];
  } catch {
    return Array.from({ length: 180 }, (_, i) => 0.35 + Math.abs(Math.sin(i / 3)) * 0.5);
  }
}

export default function ListenPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="t-label">Listening</p>
            <p className="t-mono text-muted">Original · acoustic</p>
          </div>
          <h1 className="t-h1 mt-8 max-w-3xl">Songs, mostly written at night.</h1>
          <p className="t-lead mt-6 max-w-xl italic text-muted">
            I am not a singer. I write songs anyway, and occasionally let them out.
          </p>
        </Reveal>
      </section>

      <div className="shell pb-24 pt-16 md:pb-32">
        {songs.map((song, index) => {
          const peaks = readPeaks(song.peaks);

          return (
            <Reveal key={song.slug} delay={index * 80}>
              <article className="grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-10">
                <figure className="md:col-span-5">
                  <div className="photo relative aspect-[4/3] w-full">
                    <Image
                      src={song.cover}
                      alt={`Cover for ${song.title}`}
                      fill
                      sizes="(min-width: 768px) 38vw, 100vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <figcaption className="t-mono mt-3 text-muted">
                    Frame from the video
                  </figcaption>
                </figure>

                <div className="md:col-span-7 md:pl-4">
                  <p className="t-label">Original · acoustic</p>

                  <h2 className="t-h1 mt-4">{song.title}</h2>
                  {song.gloss && (
                    <p className="t-lead mt-2 italic text-muted">“{song.gloss}”</p>
                  )}

                  <p className="t-body mt-6 max-w-md">{song.about}</p>

                  <div className="mt-10">
                    <SongPlayer src={song.audio} peaks={peaks} title={song.title} />
                  </div>

                  <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-3">
                    <div>
                      <dt className="t-label mb-1">Written</dt>
                      <dd className="t-note text-text">Dhiraj Sharma</dd>
                    </div>
                    <div>
                      <dt className="t-label mb-1">Length</dt>
                      <dd className="t-note text-text">{song.duration}</dd>
                    </div>
                    <div>
                      <dt className="t-label mb-1">Also on</dt>
                      <dd className="t-note">
                        {song.youtube ? (
                          <a
                            href={song.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-ember"
                          >
                            YouTube ↗
                          </a>
                        ) : (
                          "—"
                        )}
                      </dd>
                    </div>
                  </dl>

                  {song.lyrics && song.lyrics.length > 0 && (
                    <div className="mt-12 border-t border-line pt-8">
                      <h3 className="t-label mb-4">Lyrics</h3>
                      <div className="prose-fog max-w-md text-[1.0625rem]">
                        {song.lyrics.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {song.chords && (
                    <div className="mt-8">
                      <h3 className="t-label mb-2">Chords</h3>
                      <p className="t-mono whitespace-pre-line text-muted">{song.chords}</p>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}

        <p className="t-note mt-16 border-t border-line pt-8">
          More are being written, slowly. When one is ready it lands here first.
        </p>
      </div>
    </div>
  );
}

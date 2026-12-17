"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

type Props = {
  src: string;
  peaks: number[];
  title: string;
};

export default function SongPlayer({ src, peaks, title }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      setCurrent(audio.currentTime);
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
    };
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      setCurrent(0);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    if (audio.readyState >= 1) setDuration(audio.duration);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play();
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  function seekTo(ratio: number) {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const clamped = Math.min(1, Math.max(0, ratio));
    audio.currentTime = clamped * audio.duration;
    setCurrent(audio.currentTime);
    setProgress(clamped);
  }

  const WIDTH = 520;
  const HEIGHT = 92;
  const step = WIDTH / peaks.length;
  const barWidth = Math.max(1.2, step * 0.55);

  return (
    <div className="w-full">
      <audio ref={audioRef} src={src} preload="metadata" />

      <div className="flex items-center gap-5 md:gap-7">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-ember hover:text-ember"
        >
          {playing ? (
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="4" height="14" />
              <rect x="9" y="1" width="4" height="14" />
            </svg>
          ) : (
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true" className="ml-0.5">
              <path d="M1 1.2v13.6L13 8 1 1.2Z" />
            </svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              seekTo((event.clientX - rect.left) / rect.width);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                seekTo(progress + 0.02);
              }
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                seekTo(progress - 0.02);
              }
            }}
            className="group cursor-pointer py-2"
          >
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              preserveAspectRatio="none"
              className="h-14 w-full"
              aria-hidden="true"
            >
              {peaks.map((peak, i) => {
                const height = Math.max(2, peak * HEIGHT * 0.92);
                return (
                  <rect
                    key={`b-${i}`}
                    x={i * step}
                    y={(HEIGHT - height) / 2}
                    width={barWidth}
                    height={height}
                    fill="var(--line)"
                  />
                );
              })}
              <g clipPath="url(#song-progress)">
                {peaks.map((peak, i) => {
                  const height = Math.max(2, peak * HEIGHT * 0.92);
                  return (
                    <rect
                      key={`p-${i}`}
                      x={i * step}
                      y={(HEIGHT - height) / 2}
                      width={barWidth}
                      height={height}
                      fill="var(--ember)"
                    />
                  );
                })}
              </g>
              <defs>
                <clipPath id="song-progress">
                  <rect x="0" y="0" width={WIDTH * progress} height={HEIGHT} />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        <p className="t-mono shrink-0 tabular-nums text-muted">
          {formatTime(current)} <span className="opacity-50">/</span> {formatTime(duration || 227)}
        </p>
      </div>
    </div>
  );
}

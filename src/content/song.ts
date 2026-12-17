/**
 * The one song, and whatever comes after it.
 * Add new entries to `songs` and the page will list them.
 */
export type Song = {
  slug: string;
  title: string;
  gloss?: string;
  year?: string;
  audio: string;
  peaks: string;
  cover: string;
  duration: string;
  about: string;
  youtube?: string;
  lyrics?: string[];
  chords?: string;
};

export const songs: Song[] = [
  {
    slug: "sakdina-ma",
    title: "Sakdina ma",
    gloss: "I can’t.",
    audio: "/media/audio/sakdina-ma.mp3",
    peaks: "/media/audio/sakdina-ma.peaks.json",
    cover: "/images/song-cover.jpg",
    duration: "3:47",
    about:
      "An acoustic original, in Nepali. The title says most of it: sakdina ma — I can’t. One voice, one guitar, nothing else in the room.",
    youtube: "https://youtu.be/SrHdubDDGsg",
  },
];

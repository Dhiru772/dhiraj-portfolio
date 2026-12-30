/**
 * The link shelf. Add, remove, or reorder entries here and the /links page
 * (and anything else that imports it) updates.
 */
export type LinkItem = {
  label: string;
  href: string;
  note: string;
  external?: boolean;
};

export type LinkGroup = {
  title: string;
  note: string;
  links: LinkItem[];
};

export const linkGroups: LinkGroup[] = [
  {
    title: "Find me elsewhere",
    note: "The other places I show up.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Dhiru772",
        note: "Code, experiments, and side projects.",
        external: true,
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/@dhiru772",
        note: "Songs, and the occasional video.",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/dhiraj-sharma-504654281/",
        note: "The professional version of me.",
        external: true,
      },
      {
        label: "Email",
        href: "mailto:dhirajsharma9848@gmail.com",
        note: "The best way to reach me.",
      },
    ],
  },
  {
    title: "On this site",
    note: "Things I write, make, and keep.",
    links: [
      {
        label: "Writing",
        href: "/writing",
        note: "Notes on software and the ideas around it.",
      },
      {
        label: "Work",
        href: "/work",
        note: "Things I built, and what building them taught me.",
      },
      {
        label: "Listening",
        href: "/listen",
        note: "An original song, and something to play depending on your mood.",
      },
      {
        label: "About",
        href: "/about",
        note: "The short version, and the long one.",
      },
    ],
  },
  {
    title: "Tools I reach for",
    note: "Docs I keep coming back to.",
    links: [
      {
        label: "Next.js",
        href: "https://nextjs.org/docs",
        note: "The framework this site runs on.",
        external: true,
      },
      {
        label: "React",
        href: "https://react.dev/learn",
        note: "Components, state, and the mental model.",
        external: true,
      },
      {
        label: "TypeScript",
        href: "https://www.typescriptlang.org/docs/",
        note: "JavaScript with the sharp edges marked.",
        external: true,
      },
      {
        label: "PostgreSQL",
        href: "https://www.postgresql.org/docs/",
        note: "The database underneath most of my work.",
        external: true,
      },
      {
        label: "Prisma",
        href: "https://www.prisma.io/docs",
        note: "Schema, migrations, and typed queries.",
        external: true,
      },
      {
        label: "Supabase",
        href: "https://supabase.com/docs",
        note: "Postgres, auth, and the rest of the kit.",
        external: true,
      },
      {
        label: "Tailwind CSS",
        href: "https://tailwindcss.com/docs",
        note: "Styling without leaving the markup.",
        external: true,
      },
    ],
  },
];

import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/listen", label: "Listening" },
  { href: "/about", label: "About" },
];

const ELSEWHERE = [
  { href: "mailto:dhirajsharma9848@gmail.com", label: "Email", external: false },
  { href: "https://github.com/Dhiru772", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/dhiraj-sharma-504654281/", label: "LinkedIn", external: true },
  { href: "https://www.youtube.com/@dhiru772", label: "YouTube", external: true },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      {/* The mascot survives. Small, sitting on the horizon at the very bottom. */}
      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 translate-y-[2px] md:left-[calc(50%-11rem)]">
        <Image
          src="/cat-mark.png"
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 object-contain opacity-40"
          style={{ filter: "var(--cat-filter)" }}
        />
      </div>

      <div className="shell pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="font-serif text-xl tracking-tight">Dhiraj Sharma</p>
            <p className="t-body mt-3 max-w-sm">
              Software in the week, songs when the week is over. Most weekends I am somewhere
              above the valley.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="t-label mb-4">Pages</p>
            <ul className="space-y-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="t-note transition-colors hover:text-ember">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="t-label mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {ELSEWHERE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="t-note transition-colors hover:text-ember"
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-8 md:mt-20">
          <Link
            href="/"
            aria-label="dhiru.dev — back to the top"
            className="group block font-serif text-[clamp(3rem,11.5vw,9.5rem)] font-light leading-[0.8] tracking-[-0.055em] text-text transition-colors hover:text-ember"
          >
            dhiru<span className="text-ember">.</span>dev
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-mono text-muted">© {new Date().getFullYear()} Dhiraj Sharma</p>
          <div className="flex items-center gap-6">
            <p className="t-mono text-muted">Kathmandu, Nepal · 27.7°N 85.3°E</p>
            <a href="#main" className="t-mono text-muted transition-colors hover:text-ember">
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

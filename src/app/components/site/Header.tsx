"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/listen", label: "Listening" },
  { href: "/about", label: "About" },
];

function subscribeMode(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  return () => observer.disconnect();
}

function getMode(): "day" | "night" {
  return document.documentElement.getAttribute("data-mode") === "night" ? "night" : "day";
}

function getServerMode(): "day" | "night" {
  return "night";
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeMode, getMode, getServerMode);

  function toggle() {
    const next = theme === "night" ? "day" : "night";
    document.documentElement.setAttribute("data-mode", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode, ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "night" ? "Switch to day" : "Switch to night"}
      title={theme === "night" ? "Switch to day" : "Switch to night"}
      className="flex h-9 w-9 items-center justify-center rounded-full text-cream/65 transition-colors hover:bg-white/10 hover:text-cream"
    >
      {theme === "night" ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="shell-wide pt-4 md:pt-5">
          <div
            className={`nav-glass flex h-14 items-center justify-between rounded-full border border-white/10 pl-4 pr-2 transition-all duration-500 md:h-16 md:pl-6 md:pr-3 ${
              scrolled
                ? "bg-night/90 shadow-[0_22px_60px_-32px_rgba(0,0,0,0.95)]"
                : "bg-night/70"
            }`}
          >
            <Link
              href="/"
              aria-label="dhiru.dev — home"
              className="group relative inline-flex items-center"
            >
              <span className="relative inline-block font-serif text-[1.2rem] font-normal leading-none tracking-[-0.02em] text-cream transition-colors group-hover:text-white md:text-[1.3rem]">
                dhiru<span className="text-ember">.</span>dev
                <Image
                  src="/cat-mark.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className="pointer-events-none absolute bottom-[86%] left-[55%] h-auto w-[1.2em] origin-bottom transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-3"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Primary">
              {NAV.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group inline-flex items-center gap-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                      active ? "text-cream" : "text-cream/55 hover:text-cream"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 w-1 rounded-full transition-colors ${
                        active ? "bg-ember" : "bg-transparent group-hover:bg-cream/40"
                      }`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex h-9 w-9 items-center justify-center rounded-full text-cream/65 transition-colors hover:bg-white/10 hover:text-cream md:hidden"
              >
                {open ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M3 7h18M3 12h18M3 17h18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-40 bg-night transition-opacity duration-400 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
          <Image
            src="/images/fog-road.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "50% 40%" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/70 to-night" />

        <nav className="shell relative flex h-full flex-col justify-center gap-1 pb-24 pt-24" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline justify-between border-b border-white/12 py-5"
            >
              <span className="flex items-baseline gap-4">
                <span className="t-mono text-ember">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[2.2rem] leading-none text-cream transition-colors group-hover:text-ember">
                  {item.label}
                </span>
              </span>
              <span className="text-cream/50">↗</span>
            </Link>
          ))}
          <div className="mt-12 flex items-end justify-between gap-6">
            <p className="t-note text-cream/55">
              Kathmandu, Nepal
              <br />
              dhirajsharma9848@gmail.com
            </p>
            <p className="t-mono text-cream/35">27.7°N 85.3°E</p>
          </div>
        </nav>
      </div>
    </>
  );
}

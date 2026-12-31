"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const NAV = [
  { href: "/writing", label: "Writing" },
  { href: "/links", label: "Links" },
  { href: "/work", label: "Work" },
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
  const label = theme === "night" ? "Switch to day mode" : "Switch to night mode";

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
      role="switch"
      aria-checked={theme === "night"}
      aria-label={label}
      title={label}
      onClick={toggle}
      className="theme-switch"
    >
      <span className="theme-switch-knob" aria-hidden="true" />
      <span className="theme-switch-icon theme-switch-sun" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      </span>
      <span className="theme-switch-icon theme-switch-moon" aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
      </span>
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
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="nav-stage shell-wide pt-4 md:pt-5">
          <div
            className={`nav-glass flex h-14 items-center justify-between rounded-full pl-4 pr-2.5 md:h-16 md:pl-6 md:pr-3.5 ${
              scrolled ? "is-scrolled" : ""
            }`}
          >
            <Link
              href="/"
              aria-label="dhiru.dev — home"
              className="group relative inline-flex items-center"
            >
              <span className="nav-brand relative inline-block font-serif text-[1.2rem] font-normal leading-none tracking-[-0.02em] md:text-[1.3rem]">
                dhiru<span className="text-ember">.</span>dev
                <Image
                  src="/cat-mark.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className="nav-cat pointer-events-none absolute bottom-[86%] left-[55%] h-auto w-[1.25em] origin-bottom transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-3"
                />
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {NAV.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-sans text-[0.7rem] font-medium uppercase tracking-[0.18em] lg:px-4 ${
                      active ? "nav-chip-active" : "nav-link"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 w-1 rounded-full transition-colors ${
                        active
                          ? "bg-ember shadow-[0_0_8px_rgba(227,154,76,0.9)]"
                          : "bg-transparent"
                      }`}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="nav-icon-btn flex h-9 items-center gap-2 rounded-full pl-2.5 pr-3 transition-all active:translate-y-px lg:hidden"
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
                <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.18em]">
                  {open ? "Close" : "Menu"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-night transition-opacity duration-400 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        {open && (
          <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
            <Image
              src="/images/dusk-street.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "50% 45%" }}
            />
          </div>
        )}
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
              dhirajsharma9848@gmail.com
              <br />
              Writing · Links · Notes
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}

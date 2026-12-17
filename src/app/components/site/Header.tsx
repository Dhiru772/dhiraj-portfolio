"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/listen", label: "Listening" },
  { href: "/about", label: "About" },
];

function ThemeToggle() {
  const [theme, setTheme] = useState<"day" | "night">("day");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "night" ? "night" : "day");
  }, []);

  function toggle() {
    const next = theme === "night" ? "day" : "night";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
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
      className="flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-ember"
    >
      {theme === "night" ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-300 ${
            scrolled || open
              ? "border-b border-line bg-bg/90 backdrop-blur-md"
              : "border-b border-transparent"
          }`}
        >
          <div className="shell-wide flex h-16 items-center justify-between md:h-20">
            <Link href="/" className="group flex items-baseline gap-2.5">
              <span className="font-serif text-[1.0625rem] tracking-tight text-text">
                Dhiraj Sharma
              </span>
              <span className="t-mono hidden text-muted transition-colors group-hover:text-ember sm:inline">
                dhiru.dev
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
              {NAV.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`t-label transition-colors hover:text-text ${
                      active ? "text-text" : ""
                    }`}
                  >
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
                className="flex h-9 w-9 items-center justify-center text-muted transition-colors hover:text-ember md:hidden"
              >
                {open ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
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
        className={`fixed inset-0 z-40 bg-bg transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="shell flex h-full flex-col justify-center gap-1 pb-24 pt-20" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-baseline justify-between border-b border-line py-4"
            >
              <span className="flex items-baseline gap-4">
                <span className="t-mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h2 text-text transition-colors group-hover:text-ember">
                  {item.label}
                </span>
              </span>
              <span className="text-muted">↗</span>
            </Link>
          ))}
          <p className="t-note mt-10">
            Kathmandu, Nepal
            <br />
            dhirajsharma9848@gmail.com
          </p>
        </nav>
      </div>
    </>
  );
}

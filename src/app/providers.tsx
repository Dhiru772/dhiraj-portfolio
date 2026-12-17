"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { ridgeTheme } from "@/themes/ridge/ridge.js";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): "light" | "dark" {
  return document.documentElement.getAttribute("data-mode") === "night" ? "dark" : "light";
}

function getServerSnapshot(): "light" | "dark" {
  return "light";
}

/**
 * Wraps the app in the Astryx Ridge theme and keeps its colour mode in sync
 * with the site's own day/night switch (`data-mode` on <html>).
 *
 * Astryx owns `data-theme` on <html> ("light" | "dark") and the site owns
 * `data-mode` ("day" | "night"); the MutationObserver above bridges the two
 * so the header toggle re-themes Astryx components immediately.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <Theme theme={ridgeTheme} mode={mode}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}

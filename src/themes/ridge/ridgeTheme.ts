import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";

/**
 * Golden hour — the Astryx theme for dhiru.dev.
 *
 * Day is warm paper (#f4eddf), night is warm ink (#0b0806). The values mirror
 * the CSS custom properties in globals.css so Astryx components sit inside the
 * photographic layout instead of on top of it. Every colour is a [light, dark]
 * tuple so Astryx's `mode` prop can switch day/night with the site.
 */
export const ridgeTheme = defineTheme({
  name: "ridge",
  extends: neutralTheme,

  tokens: {
    // Surfaces
    "--color-background-body": ["#f4eddf", "#0b0806"],
    "--color-background-surface": ["#ebe1d0", "#14100b"],
    "--color-background-card": ["#ebe1d0", "#14100b"],
    "--color-background-popover": ["#f8f1e5", "#19140e"],
    "--color-background-muted": ["#ebe1d0", "#14100b"],
    "--color-background-inverted": ["#171009", "#f4ecdd"],

    // Text
    "--color-text-primary": ["#171009", "#f4ecdd"],
    "--color-text-secondary": ["#6f6250", "#a99b86"],
    "--color-text-disabled": ["#a2957f", "#5a5144"],
    "--color-text-accent": ["#a8541b", "#e39a4c"],

    // Accent (late sun)
    "--color-accent": ["#a8541b", "#e39a4c"],
    "--color-accent-muted": ["#f0ddc4", "#3a2412"],
    "--color-on-accent": ["#fff8ec", "#1a1006"],
    "--color-icon-accent": ["#a8541b", "#e39a4c"],
    "--color-icon-primary": ["#171009", "#f4ecdd"],
    "--color-icon-secondary": ["#6f6250", "#a99b86"],

    // Lines
    "--color-border": ["#d8cbb6", "#2a241c"],
    "--color-border-emphasized": ["#c3b39c", "#3d352a"],
    "--color-border-control": ["#ad9c84", "#5a5144"],

    // Status
    "--color-error": ["#b3372a", "#d65a45"],
    "--color-error-muted": ["#f0d9d3", "#3a1c17"],
    "--color-on-error": ["#fff8ec", "#fff8ec"],
    "--color-text-error": ["#9b2c1f", "#e78a72"],
    "--color-success": ["#47753f", "#7fa678"],
    "--color-success-muted": ["#dce6d7", "#1f2a1c"],
    "--color-on-success": ["#fff8ec", "#fff8ec"],
    "--color-text-success": ["#3f6a3b", "#8eb487"],

    // Type: Astryx names these from the next/font CSS variables.
    "--font-family-body":
      'var(--font-instrument), ui-sans-serif, system-ui, -apple-system, sans-serif',
    "--font-family-heading":
      'var(--font-newsreader), ui-serif, Georgia, "Times New Roman", serif',
    "--font-family-code":
      'var(--font-jetbrains), ui-monospace, "SF Mono", Menlo, monospace',

    // Radius: soft controls, almost-square cards, like a film still.
    "--radius-inner": "8px",
    "--radius-element": "10px",
    "--radius-container": "16px",
    "--radius-page": "24px",

    // Focus
    "--focus-outline-color": ["#a8541b", "#e39a4c"],
    "--focus-outline-offset": "3px",
  },

  components: {
    button: {
      base: {
        borderRadius: "999px",
        fontFamily:
          'var(--font-instrument), ui-sans-serif, system-ui, -apple-system, sans-serif',
        fontWeight: "500",
        letterSpacing: "0.01em",
      },
    },
    "text-input": {
      base: {
        borderRadius: "8px",
      },
    },
    "text-area": {
      base: {
        borderRadius: "8px",
      },
    },
  },
});

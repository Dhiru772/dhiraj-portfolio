import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";

/**
 * Ridge — the Astryx theme for dhiru.dev.
 *
 * Day is paper (#efebe2), night is ink (#0b0b0c). Paper/ink values mirror the
 * CSS custom properties in globals.css so Astryx components sit inside the
 * editorial layout instead of on top of it. Every colour is a [light, dark]
 * tuple so Astryx's `mode` prop can switch day/night with the site.
 */
export const ridgeTheme = defineTheme({
  name: "ridge",
  extends: neutralTheme,

  tokens: {
    // Surfaces
    "--color-background-body": ["#efebe2", "#0b0b0c"],
    "--color-background-surface": ["#e7e2d7", "#131315"],
    "--color-background-card": ["#e7e2d7", "#131315"],
    "--color-background-popover": ["#f4f0e8", "#17171a"],
    "--color-background-muted": ["#e7e2d7", "#131315"],
    "--color-background-inverted": ["#14130f", "#e9e5db"],

    // Text
    "--color-text-primary": ["#14130f", "#e9e5db"],
    "--color-text-secondary": ["#6c675d", "#8b8778"],
    "--color-text-disabled": ["#a39c8f", "#55524a"],
    "--color-text-accent": ["#a8452a", "#c4643f"],

    // Accent (ember)
    "--color-accent": ["#a8452a", "#c4643f"],
    "--color-accent-muted": ["#ead9d0", "#33201a"],
    "--color-on-accent": ["#f5efe6", "#f5efe6"],
    "--color-icon-accent": ["#a8452a", "#c4643f"],
    "--color-icon-primary": ["#14130f", "#e9e5db"],
    "--color-icon-secondary": ["#6c675d", "#8b8778"],

    // Lines
    "--color-border": ["#d3ccbd", "#26262a"],
    "--color-border-emphasized": ["#b8ae9d", "#3b3a3d"],
    "--color-border-control": ["#a79d8b", "#55534e"],

    // Status
    "--color-error": ["#b3372a", "#d65a45"],
    "--color-error-muted": ["#f0d9d3", "#3a1c17"],
    "--color-on-error": ["#f5efe6", "#f5efe6"],
    "--color-text-error": ["#9b2c1f", "#e78a72"],
    "--color-success": ["#47753f", "#7fa678"],
    "--color-success-muted": ["#dce6d7", "#1f2a1c"],
    "--color-on-success": ["#f5efe6", "#f5efe6"],
    "--color-text-success": ["#3f6a3b", "#8eb487"],

    // Type: Astryx names these from the next/font CSS variables.
    "--font-family-body":
      'var(--font-newsreader), ui-serif, Georgia, "Times New Roman", serif',
    "--font-family-heading":
      'var(--font-newsreader), ui-serif, Georgia, "Times New Roman", serif',
    "--font-family-code":
      'var(--font-jetbrains), ui-monospace, "SF Mono", Menlo, monospace',

    // Radius: almost square, like a printed plate.
    "--radius-inner": "2px",
    "--radius-element": "2px",
    "--radius-container": "3px",
    "--radius-page": "4px",

    // Focus
    "--focus-outline-color": ["#a8452a", "#c4643f"],
    "--focus-outline-offset": "3px",
  },

  components: {
    button: {
      base: {
        borderRadius: "2px",
        fontFamily:
          'var(--font-instrument), ui-sans-serif, system-ui, -apple-system, sans-serif',
        fontWeight: "500",
        letterSpacing: "0.01em",
      },
    },
    "text-input": {
      base: {
        borderRadius: "2px",
      },
    },
    "text-area": {
      base: {
        borderRadius: "2px",
      },
    },
  },
});

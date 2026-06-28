/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mapped to CSS variables for dynamic Light/Dark theme swapping
        "background": "var(--color-background)",
        "on-background": "var(--color-on-background)",
        "surface-container-lowest": "var(--color-surface-container-lowest)",
        "surface-container-low": "var(--color-surface-container-low)",
        "surface-container": "var(--color-surface-container)",
        "surface-container-high": "var(--color-surface-container-high)",
        "surface-container-highest": "var(--color-surface-container-highest)",
        
        "on-surface": "var(--color-on-surface)",
        "on-surface-variant": "var(--color-on-surface-variant)",
        "outline": "var(--color-outline)",
        "outline-variant": "var(--color-outline-variant)",

        // Brand Colors
        "primary": "#625981",
        "primary-container": "#dcd0ff",
        "primary-fixed-dim": "#ccc0ee",
        "primary-fixed": "#e7deff",
        "on-primary-fixed-variant": "#4a4168",
        "on-primary-fixed": "#1e1539",
        "on-primary-container": "#60577f",
        "on-primary": "#ffffff",
        
        "secondary": "#636037",
        "secondary-container": "#e7e1ae",
        "secondary-fixed": "#eae4b1",
        "secondary-fixed-dim": "#cdc897",
        "on-secondary-fixed": "#1e1c00",
        "on-secondary-fixed-variant": "#4b4822",
        "on-secondary-container": "#67643b",
        "on-secondary": "#ffffff",

        "tertiary": "#3b6663",
        "tertiary-container": "#b2dfdb",
        "tertiary-fixed": "#beebe7",
        "tertiary-fixed-dim": "#a2cfcb",
        "on-tertiary-fixed": "#00201e",
        "on-tertiary-fixed-variant": "#224e4b",
        "on-tertiary-container": "#396461",
        "on-tertiary": "#ffffff",

        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "on-error": "#ffffff",

        "surface-variant": "#e3e2df",
        "inverse-on-surface": "#f2f1ee",
        "inverse-surface": "#2f312f",
        "inverse-primary": "#ccc0ee",
        "surface": "#faf9f6",
        "surface-dim": "#dbdad7",
        "surface-bright": "#faf9f6",
        "surface-tint": "#625981"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "16px",
        "gutter": "24px",
        "sm": "12px",
        "base": "8px",
        "margin-desktop": "64px",
        "lg": "48px",
        "md": "24px",
        "xs": "4px",
        "xl": "80px"
      },
      fontFamily: {
        "body-lg": ["Be Vietnam Pro"],
        "headline-md": ["Plus Jakarta Sans"],
        "display-lg-mobile": ["Plus Jakarta Sans"],
        "display-lg": ["Plus Jakarta Sans"],
        "body-md": ["Be Vietnam Pro"],
        "label-bold": ["Be Vietnam Pro"]
      },
      fontSize: {
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "700"}],
        "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "800"}],
        "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800"}],
        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
        "label-bold": ["14px", {"lineHeight": "1.0", "letterSpacing": "0.05em", "fontWeight": "700"}]
      }
    },
  },
  plugins: [],
}

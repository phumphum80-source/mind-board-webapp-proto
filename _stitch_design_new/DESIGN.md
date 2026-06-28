---
name: MindBoard Understated Kitsch
colors:
  surface: '#faf9f6'
  surface-dim: '#dbdad7'
  surface-bright: '#faf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f0'
  surface-container: '#efeeeb'
  surface-container-high: '#e9e8e5'
  surface-container-highest: '#e3e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#48454e'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f2f1ee'
  outline: '#79757e'
  outline-variant: '#cac4ce'
  surface-tint: '#625981'
  primary: '#625981'
  on-primary: '#ffffff'
  primary-container: '#dcd0ff'
  on-primary-container: '#60577f'
  inverse-primary: '#ccc0ee'
  secondary: '#636037'
  on-secondary: '#ffffff'
  secondary-container: '#e7e1ae'
  on-secondary-container: '#67643b'
  tertiary: '#3b6663'
  on-tertiary: '#ffffff'
  tertiary-container: '#b2dfdb'
  on-tertiary-container: '#396461'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e7deff'
  primary-fixed-dim: '#ccc0ee'
  on-primary-fixed: '#1e1539'
  on-primary-fixed-variant: '#4a4168'
  secondary-fixed: '#eae4b1'
  secondary-fixed-dim: '#cdc897'
  on-secondary-fixed: '#1e1c00'
  on-secondary-fixed-variant: '#4b4822'
  tertiary-fixed: '#beebe7'
  tertiary-fixed-dim: '#a2cfcb'
  on-tertiary-fixed: '#00201e'
  on-tertiary-fixed-variant: '#224e4b'
  background: '#faf9f6'
  on-background: '#1b1c1a'
  surface-variant: '#e3e2df'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

The design system is built on the concept of "Understated Kitsch"—a bridge between nostalgic scrapbook aesthetics and modern digital minimalism. It is designed for "MindBoard," a space for reflection, curation, and creative thought. The brand personality is whimsical, gentle, and tactile, aiming to evoke a sense of calm playfulness.

The style leverages **Minimalism** as a structural foundation but overlays it with **Tactile/Skeuomorphic** accents. Key visual drivers include:
- **Soft Grain:** Subtle noise textures applied to backgrounds to reduce digital "harshness."
- **Sticker Logic:** Interactive elements often appear as if "placed" on a surface, using subtle offsets rather than traditional heavy shadows.
- **Wavy Geometries:** Moving away from standard rectangles to introduce organic, wavy borders for primary containers, suggesting flow and flexibility of thought.

## Colors

The palette is anchored in desaturated pastels to maintain a calming environment for reflection, with a single high-energy pop for critical actions.

- **Primary (Lavender):** Used for large surfaces, focus states, and the primary "calm" brand identifier.
- **Secondary (Muted Lemon):** Used for highlighting, secondary buttons, and "sticker" notes.
- **Tertiary (Soft Teal):** Reserved for success states, categorization, and decorative wavy dividers.
- **Contrast (Burnt Coral):** A "pop" color used sparingly for delete actions, urgent notifications, or primary Call-to-Action icons.
- **Neutral:** A warm, off-white "Paper" base with a 2% grain overlay to avoid the sterile feel of pure white.

## Typography

This design system utilizes **Plus Jakarta Sans** for headlines to provide a friendly, bold, and rounded personality. **Be Vietnam Pro** is used for body text and labels to maintain readability while echoing the contemporary, approachable vibe of the system.

- **Headlines:** Should always use high weights (700+) to create a "printed" look.
- **Body:** Uses generous line-height to ensure a relaxed, breathable reading experience.
- **Labels:** Small, bold caps are used for navigation and meta-data to create a structured "tag" or "sticker" feel.

## Layout & Spacing

The layout follows a **Fluid Grid** model with high internal padding to simulate a physical board or scrapbook. 

- **Desktop:** A 12-column grid with wide 64px margins to center the content, creating a focused "island" in the middle of the screen.
- **Mobile:** A 4-column grid with 16px margins.
- **Rhythm:** All spacing is based on an 8px baseline. Use `lg` (48px) spacing between distinct content sections to maintain the "organized but airy" feel. 
- **Wavy Dividers:** Use horizontal SVG waves as section breaks instead of straight lines to reinforce the "Understated Kitsch" narrative.

## Elevation & Depth

Depth is conveyed through **Tonal Layers** and **Subtle Offsets** rather than traditional fuzzy shadows.

- **The Base:** The neutral background sits at the bottom with a subtle grain texture.
- **The Stickers (Mid-Level):** Elements like cards and chips use a "Flat Shadow" (2px offset, 0 blur, 10% opacity black) to look like they are slightly raised stickers.
- **Floating Controls (Top-Level):** Toolbars or FABs use a soft backdrop blur (Glassmorphism) with a 1px solid white border to separate them from the eclectic board content underneath.

## Shapes

The shape language is predominantly **Rounded**, avoiding sharp corners to keep the UI friendly and safe.

- **Standard Containers:** Use `rounded-lg` (1rem) as the default.
- **Interactive Elements:** Buttons and Input fields use `rounded-xl` (1.5rem) to lean into the "pill" aesthetic without becoming fully circular.
- **Specialty Shapes:** Main content headers should feature a "Wavy" bottom mask (a gentle sine wave with a 16px amplitude) to break the grid's rigidity.

## Components

- **Buttons:** Large, high-contrast pills. The primary button uses the Accent color (Burnt Coral) with a 2px offset border in a darker shade to create a "pressable" tactile feel.
- **Chips/Tags:** Designed to look like washi-tape or small stickers. Use the Secondary (Lemon) or Tertiary (Teal) colors with a slight 2-degree rotation for a "hand-placed" effect.
- **Cards:** White or Lavender backgrounds with `rounded-lg` corners. Cards do not have borders; they use the "Sticker Logic" flat shadow for definition.
- **Input Fields:** Soft-teal background with a subtle inset shadow to indicate "writable" space. The cursor should be the primary lavender color.
- **Checkboxes:** Instead of standard boxes, use "Circular Hearts" or "Rounded Star" shapes to lean into the kitsch aesthetic while maintaining functional clarity.
- **The "Board" Item:** A unique component for this system that allows users to pin images or text. It includes a "Paperclip" or "Pin" icon overlay at the top center.
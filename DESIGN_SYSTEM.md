# Yashotantra Technologies - Design System

## Brand Overview

Yashotantra Technologies is a full-stack software house specializing in Web, Android, iOS, and Blockchain development. The website showcases enterprise-grade solutions with a modern, professional aesthetic.

## Color Palette

The brand uses a sophisticated dark theme with cyan/teal accents for a premium tech aesthetic:

- **Primary Color**: Cyan/Teal (#1CC8CF) - HSL: 176 100% 40%
  - Used for CTAs, highlights, accents, and interactive elements
  - Represents innovation and technology leadership

- **Background**: Dark Navy (#0F172A) - HSL: 207 100% 7%
  - Deep, professional background for premium feel
  - Ensures excellent contrast for readability

- **Secondary**: Navy Blue (#1E3A5F) - HSL: 221 67% 27%
  - Used for secondary UI elements and borders
  - Complements the primary accent

- **Neutrals**: 
  - Foreground: HSL 210 40% 98% (near white for text)
  - Muted: HSL 210 40% 20-22% (for secondary text)
  - Border: HSL 207 100% 15-16% (for dividers)

## Typography

- **Headings**: Inter (sans-serif)
  - Weights: 600 (semibold) for larger headings, 700+ (bold) for main titles
  - Sizes: 7xl, 5xl, 4xl, 3xl, 2xl, xl

- **Body Text**: Inter (sans-serif)
  - Regular weight for paragraphs
  - Small size (sm, xs) for metadata and labels

- **Code/Monospace**: JetBrains Mono
  - Used for tech tags and code snippets

## Components & Effects

### Glassmorphism
All major sections use glassmorphism for depth:
- `.glass`: Light 5% opacity with 16px blur
- `.glass-strong`: 8% opacity with 24px blur for emphasis

### Cards & Containers
- **Service Cards**: Rounded corners (12px), hover lift effect (-8px), gradient hover effects
- **Project Cards**: Hover scale on gradient, border highlights on interaction
- **Feature Tags**: Primary/secondary background with subtle borders

### Animations
- **Entrance**: Fade + slide (0.6s)
- **Hover**: Lift effect (0.3s), scale transitions
- **Stagger**: 0.1s delay between child elements

## Design Tokens

All colors, sizes, and transitions are managed through CSS custom properties in `globals.css` for consistent theming and easy updates.

## Accessibility

- Proper contrast ratios (WCAG AA compliant)
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support

## Logo & Branding

- **Primary Logo**: Full logotype with icon and text
- **Icon**: Peacock feather + circuit board + growth arrow
  - Symbolizes: Vision (peacock), Technology (circuits), Growth (arrow)

## File Organization

- `/components` - Reusable component modules
- `/app/globals.css` - Design tokens and global styles
- `/tailwind.config.ts` - Tailwind configuration with extended tokens
- `/public` - Brand assets (logos, icons, manifest)

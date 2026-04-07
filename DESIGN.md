# Design Brief

**Purpose**: Premium Indian real estate builder showcase — convert property inquiries via WhatsApp. Trustworthy, aspirational, conversion-focused. Mobile-first responsive.

**Tone**: Sophisticated minimalism. Premium editorial. Professional confidence with accessibility warmth.

**Palette**:
| Token | OKLCH | Hex | Purpose |
|-------|-------|-----|---------|
| Primary | 0.3 0.18 264 | #1C2552 | Navy — trust, depth |
| Secondary | 0.64 0.18 84 | #CA8A04 | Warm amber — premium accent |
| Accent | 0.62 0.24 25 | #D76D5E | Coral/terracotta — CTA, WhatsApp |
| Background | 0.98 0.02 84 | #FDFAF0 | Cream warm white |
| Foreground | 0.2 0.02 264 | #30313A | Deep slate text |
| Muted | 0.92 0.02 264 | #E8E6DE | Soft sage border |
| Destructive | 0.55 0.22 25 | #C92C24 | Alert red |

**Typography**:
- Display: Instrument Serif Italic (premium headlines, hero titles)
- Body: Satoshi (clean, professional body text)
- Mono: JetBrains Mono (data, timelines, prices)

**Shape & Elevation**:
- Card radius: 12px (`rounded-lg`)
- Buttons: 0px (`rounded-none`) — architectural precision
- Shadows: `shadow-card` (2px blur, 4% opacity), `shadow-elevated` (10px blur, 8% opacity)
- Borders: 1px solid `border-muted` throughout

**Structural Zones**:
| Zone | Background | Treatment |
|------|-----------|-----------|
| Header/Nav | `bg-card` | Sticky, `border-b`, `shadow-card` |
| Hero | `bg-background` | Gradient accent overlay, large image |
| Content Sections | `bg-background` | Alternating: `bg-card` for every other section |
| Project Cards | `bg-card` | `shadow-card`, 12px radius, hover: `shadow-elevated` scale-105 |
| Footer | `bg-muted/20` | `border-t`, dark text |
| Floating WhatsApp | `bg-accent` | Fixed bottom-right, 60px circle, always visible |

**Component Patterns**:
- Project card: image (4:3), title (Instrument Serif), price (Satoshi mono, bold), RERA badge (green pill), possession timeline (gray text)
- Enquiry CTA: white text on coral, uppercase, `btn-whatsapp` utility
- RERA badge: green background, pill-shaped, small text
- Price display: Satoshi Mono, 24px, bold

**Motion**:
- Buttons: `hover:scale-105 active:scale-95` with `transition-smooth`
- Cards: `hover:shadow-elevated` on hover
- WhatsApp button: pulse on page load (optional)

**Constraints**:
- No dark mode gradients (light mode only, optional dark fallback)
- WhatsApp CTA always visible and prominent
- RERA compliance messaging throughout
- No generic AI aesthetics — warm, India-specific color language

**Signature Detail**: Terracotta coral WhatsApp button with gentle lift animation on hover — draws eye, encourages tap-to-chat conversion.

**SEO & Accessibility**:
- Semantic HTML (nav, main, article, footer)
- Images: alt text for all project photos and badges
- Links: WhatsApp links via `wa.me/919876543210` (mobile), fallback link for desktop
- Viewport: responsive, mobile-first breakpoints (sm, md, lg)

**Files**:
- `src/frontend/src/index.css` — OKLCH tokens, @font-face declarations, utility classes
- `src/frontend/tailwind.config.js` — custom shadows, updated border radius
- `src/frontend/public/assets/fonts/` — Instrument Serif, Satoshi, JetBrains Mono

# MedGhana Visual Redesign

## Design Direction
- **Style:** Warm & Approachable
- **Visual Richness:** Illustrations & Graphics
- **Colors:** Keep Teal, Add Warmth
- **Motion:** Minimal (static improvements only)
- **Illustration Style:** Flat & Geometric

## Color Palette Updates

| Token | Current | New | Usage |
|-------|---------|-----|-------|
| Background | #FFFFFF | #FDF8F3 (Cream) | Page background |
| Surface | #F7F5F0 | #FEF6EE (Soft Peach) | Cards, sections |
| Accent Warm | #D4A853 | #F4A261 (Soft Orange) | Highlights, badges |
| Accent Light | — | #F9DCC4 (Warm Yellow) | Decorative shapes |
| Shadow | Gray | rgba(244,162,97,0.1) | Warm card shadows |
| Primary | #0D7377 | Keep | Buttons, links |

## Component Changes

### Cards
- Border radius: 12px → 16px (rounded-2xl)
- Shadow: warm-tinted `shadow-[0_4px_20px_rgba(244,162,97,0.1)]`
- Border: subtle orange-100
- Increased padding

### Buttons
- Primary: rounded-full, subtle teal gradient
- Secondary: cream background with teal text
- Hover: slight scale (1.02)

### Inputs
- Warmer border (orange-200)
- Cream background on focus
- Search bar: rounded-full

## Illustrations

### Doctor Avatars
- Flat geometric: oval head, simple features
- Colored circular backgrounds
- CSS/SVG-based, no external assets

### Service Icons
- 2-3 colors from warm palette
- Gradient circle containers
- Telemedicine: video + person
- Pharmacy: pill + leaf
- Emergency: ambulance + heart

### Decorative Elements
- Background blobs (CSS border-radius)
- Small geometric accents (circles, dots)
- Low opacity (5-10%), warm colors

## Layout Changes

### Page Structure
- Welcome banner at top with greeting
- Section spacing: mb-8 → mb-12
- Alternating backgrounds (cream/white)
- Decorative section headers

### Header
- Remove hard border, use shadow
- Warm accent on logo
- Cream-tinted elements

### Bottom Navigation
- Cream background
- Pill-shaped active indicator
- Larger icons (28px)
- Subtle top shadow

### Emergency FAB
- Softer pulse animation
- White inner glow
- Slightly larger on mobile

## Implementation Order
1. Update globals.css with new colors
2. Add decorative blob components
3. Update card styling
4. Update button styling
5. Create doctor avatar component
6. Add welcome banner to homepage
7. Enhance emergency banner
8. Update quick actions
9. Enhance all page sections
10. Update header and navigation

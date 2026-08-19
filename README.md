# Ironcore Fitness — High-Converting Premium Gym Website Demo

A production-grade, dark-luxury gym website built with **Astro** and **Tailwind CSS v4**. Specifically designed for web developers to cold-call and showcase to high-ticket gym owners, fitness studio founders, and CrossFit box operators.

---

## ⚡ Key Highlights for Selling to Gym Owners

1. **WhatsApp Conversion Engine**: Every CTA (`Join Now`, `Membership Details`, `Book a Tour`, `Personal Training`) connects directly to WhatsApp with pre-filled context messages.
2. **Dark Luxury Fitness Aesthetic**: Deep obsidian theme (`#08090b`) with energetic electric lime accents (`#ccff00`), clean typography, and high-impact photography.
3. **Mobile-First Experience**: Includes sticky bottom WhatsApp + Join Now bar, responsive hamburger drawer, and fast touch interactions.
4. **Local SEO & Schema Markup**: Pre-configured JSON-LD structured data (`HealthClub` / `LocalBusiness`), OpenGraph tags, and semantic HTML for instant Google search rankings.
5. **Central Configuration File**: The entire website can be rebranded for any gym client in under 2 minutes by updating `src/data/gymConfig.ts`.

---

## 📂 Project Architecture

- **`src/data/gymConfig.ts`** — Central configuration object containing gym name, phone, WhatsApp number, opening hours, pricing plans, trainers, facilities, testimonials, and gallery images.
- **`src/layouts/Layout.astro`** — Core layout with Google Fonts, SEO metadata, and JSON-LD schema.
- **`src/components/Navbar.astro`** — Sticky header with mobile navigation drawer and instant action buttons.
- **`src/components/Hero.astro`** — High-impact hero section with trust badges and dual CTAs.
- **`src/components/SocialProof.astro`** — Verified rating, member counts, and coach numbers.
- **`src/components/WhyChooseUs.astro`** — 4 luxury value propositions.
- **`src/components/Facilities.astro`** — 6 visual facility showcase cards.
- **`src/components/Membership.astro`** — 3 non-ecommerce conversion-focused pricing tiers.
- **`src/components/Trainers.astro`** — Coach roster with certifications and direct consult links.
- **`src/components/Testimonials.astro`** — Authentic member progress reviews with 5-star ratings.
- **`src/components/Gallery.astro`** — Modern masonry layout of gym interiors and equipment.
- **`src/components/LocationHours.astro`** — Facility address, operating timings, and interactive map UI.
- **`src/components/FinalCTA.astro`** — High-converting bottom banner.
- **`src/components/FloatingWhatsApp.astro`** — Floating WhatsApp trigger with active pulse badge.
- **`src/components/MobileStickyBar.astro`** — Sticky mobile bottom conversion bar.

---

## 🚀 Development Commands

```bash
# Start background dev server
astro dev --background

# Check status
astro dev status

# Build for production
npm run build
```

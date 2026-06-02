# Bluedrop Solar & Irrigation — Website Project Design Document

**Project Codename:** BlueDropWeb  
**Domain:** [bluedropsolar.com](https://bluedropsolar.com)  
**Prepared by:** Senior Developer — Blaxium (blaxium.com)  
**Version:** 1.0.0  
**Date:** May 2026

---

## Table of Contents

1. [Company Description & Overview](#1-company-description--overview)
2. [Online Presence Overview](#2-online-presence-overview)
3. [Project Objectives & Goals](#3-project-objectives--goals)
4. [Brand Identity & Design System](#4-brand-identity--design-system)
5. [Tech Stack](#5-tech-stack)
6. [Site Architecture & Pages](#6-site-architecture--pages)
7. [Must-Dos & Don'ts](#7-must-dos--donts)
8. [Development Guidelines](#8-development-guidelines)
9. [Skills Required](#9-skills-required)
10. [SEO Strategy](#10-seo-strategy)
11. [Deployment Notes](#11-deployment-notes)

---

## 1. Company Description & Overview

**Bluedrop – Solar & Irrigation** is a Zimbabwean-based company specializing in three core infrastructure disciplines: solar energy systems, borehole drilling and water solutions, and irrigation support systems. Founded and operating in Zimbabwe, the company serves a diverse clientele including homeowners, businesses, farms, institutions, and rural communities facing power and water access challenges.

Their service offering spans the full lifecycle of installation — from site surveys and system design through to installation, maintenance, and rehabilitation. Key differentiators include cost-effective, off-grid-capable solutions that do not depend on Zimbabwe's national electricity grid, making them highly relevant in an environment of persistent load-shedding and limited water infrastructure.

**Core Services:**
- Solar Power Systems (1kVA – 15kVA+), maintenance, and load assessments
- Borehole surveys, drilling, casing, rehabilitation, and maintenance
- Water tank and pump installation
- Solar-powered irrigation pumping and drip irrigation support
- Farm and mining water distribution infrastructure
- Water transfer systems

**Contact:**
- Phone: +263 77 969 5961 | +263 715 204 072
- Email: sales@bluedropsolar.com
- Website: bluedropsolar.com

---

## 2. Online Presence Overview

Currently, Bluedrop does not have a strong or indexed web presence. The goal of this project is to establish a world-class digital footprint that positions the company as the leading solar and irrigation solutions provider in Zimbabwe. The website will serve as the primary lead generation and brand authority platform — replacing reliance on word-of-mouth and social referrals with a 24/7 digital sales engine.

**Target Audience:**
- Zimbabwean homeowners seeking solar and borehole solutions
- Commercial and industrial business owners
- Agricultural farm operators needing irrigation and water infrastructure
- Mining operations requiring water distribution systems
- NGOs and institutional buyers (schools, clinics, community centres)

**Competitive Context:**
The Zimbabwean solar and borehole market is growing rapidly. Competitors are largely operating without professional web presences, giving Bluedrop a significant first-mover advantage in digital visibility if executed correctly.

---

## 3. Project Objectives & Goals

### Primary Objectives

| # | Objective | Success Metric |
|---|-----------|---------------|
| 1 | Rank #1 on Google Zimbabwe for target keywords | Page 1, position 1–3 within 90 days of launch |
| 2 | Generate qualified leads via the contact/quote form | Minimum 10 leads/month within 60 days |
| 3 | Establish brand authority and trust | Avg. session duration > 2 min, bounce rate < 50% |
| 4 | Deliver a flawless mobile experience | Mobile Lighthouse score > 90 |
| 5 | Achieve exceptional performance | PageSpeed Insights score > 90 on desktop & mobile |

### Secondary Goals

- Showcase portfolio work to build social proof and client confidence
- Provide clear, educational service descriptions that pre-qualify visitors
- Support WhatsApp-driven inquiries as the primary local communication channel
- Enable future blog/news content to compound SEO rankings over time
- Deploy cleanly on a cPanel/CyberPanel hosting environment with zero server-side dependencies beyond PHP (for form handling)

---

## 4. Brand Identity & Design System

### Logo-Derived Color Palette

Extracted directly from the official Bluedrop logo:

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| `--color-primary` | Electric Blue | `#1E9FD8` | "BLUE" wordmark, CTAs, links |
| `--color-secondary` | Vibrant Green | `#4CBB3C` | "DROP/OP" wordmark, accents |
| `--color-gradient-start` | Lime Green | `#5FCE45` | Drop icon top gradient |
| `--color-gradient-end` | Forest Green | `#2A7A2A` | Drop icon bottom gradient |
| `--color-dark` | Rich Black | `#0A0A0A` | Logo background, dark mode bg |
| `--color-text-muted` | Slate Gray | `#7A8A99` | "SOLAR & IRRIGATION" subtitle |
| `--color-surface` | Off-White | `#F5F9FC` | Light mode card backgrounds |
| `--color-white` | Pure White | `#FFFFFF` | Text on dark, light mode bg |

### Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Display / Hero | Bebas Neue | 400 | Bold, industrial, commanding — matches the logo's all-caps energy |
| Headings (H1–H3) | Montserrat | 700, 600 | Clean, modern, professional |
| Body Text | DM Sans | 400, 500 | Highly legible, neutral, pairs well with Montserrat |
| Labels / Badges | Montserrat | 600, uppercase | Small caps for section tags |

### Visual Language

- **Motif:** Water droplets, solar rays, flowing curves — integrated into background patterns and section dividers
- **Gradients:** Blue-to-green (matching logo) used sparingly — hero backgrounds, CTA buttons, icon fills
- **Iconography:** Phosphor Icons or Lucide — stroke-based, consistent weight, no emojis
- **Imagery:** High-quality imagery of solar panels on African homes, boreholes, green farmland, blue skies — local Zimbabwean context where possible
- **Tone:** Trustworthy, capable, modern, approachable — not corporate-cold, not casual

---

## 5. Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Markup | HTML5 (semantic) | SEO-friendly, accessible, cPanel compatible |
| Styling | CSS3 + Bootstrap 5 | Responsive grid, utility classes, broad browser support |
| Animations | GSAP 3 + ScrollTrigger | Industry-standard, GPU-accelerated, precise timeline control |
| Scroll Reveal | AOS (Animate On Scroll) | Lightweight fallback for simple scroll-in effects |
| 3D / WebGL | Three.js | Immersive hero section, particle/water droplet effect |
| Icons | Phosphor Icons (CDN) | Consistent stroke-based icon set, tree-shakeable |
| Fonts | Google Fonts CDN | Bebas Neue, Montserrat, DM Sans |
| Form Handling | PHP (native cPanel) | Server-side form processing + honeypot spam protection |
| SEO | Static HTML meta tags + JSON-LD | No dependency on JS for crawlability |
| Hosting | CyberPanel (cPanel-compatible) | As per client requirement |
| Version Control | Git + GitHub | Standard CI/CD ready deployment |

**Why not a CMS/framework?** Pure HTML/CSS/JS with PHP for forms gives the best possible performance scores, zero build-step deployment to cPanel, and eliminates CMS attack surfaces — ideal for a company website of this scope.

---

## 6. Site Architecture & Pages

### Page Map

```
bluedropsolar.com/
├── index.html          ← Home
├── about.html          ← About Us
├── services.html       ← Services (overview hub)
│   ├── solar.html      ← Solar Energy Solutions
│   ├── borehole.html   ← Borehole & Water Solutions
│   └── irrigation.html ← Irrigation Support Solutions
├── portfolio.html      ← Portfolio / Projects
├── contact.html        ← Contact & Quote Request
└── 404.html            ← Custom error page
```

---

### Page-by-Page Feature Breakdown

#### `index.html` — Home

| Section | Feature |
|---------|---------|
| **Navbar** | Fixed/sticky, transparent-to-solid on scroll, logo, nav links, dark/light toggle, CTA button "Get a Free Quote" |
| **Hero** | Full-viewport Three.js animated water particle background, kinetic headline text, dual CTA buttons (Quote + Services), scroll indicator arrow |
| **Stats Bar** | Animated counters (projects completed, clients served, years in business) triggered on scroll |
| **Services Overview** | 3-column card grid (Solar / Borehole / Irrigation) with hover animations, icons, short description, "Learn More" links |
| **About Snapshot** | Split layout — left: company intro paragraph + values icons; right: image with green overlay and floating badge |
| **Why Choose Us** | Icon grid with GSAP stagger animation — Proven Experience, Efficient Processes, Professional Team, Tech-Driven Solutions |
| **CTA Banner** | Full-width gradient banner with headline + WhatsApp CTA + Quote CTA |
| **Portfolio Teaser** | Masonry image grid (3–4 featured projects) with overlay reveal on hover |
| **Testimonials** | Auto-sliding carousel with client quotes and star ratings |
| **Footer** | Logo, nav links, contact details, social icons, developer credit, copyright |

---

#### `about.html` — About Us

| Section | Feature |
|---------|---------|
| **Page Hero** | Short parallax hero with page title and breadcrumb |
| **Company Story** | Two-column layout — narrative text left, logo/image right, AOS fade-in |
| **Mission & Vision** | Side-by-side cards with gradient accent borders and icon headers |
| **Our Values** | Animated icon cards — Integrity, Professionalism, Sustainability, Innovation |
| **Timeline** | Company timeline from its inception to current year |
| **CTA Strip** | Internal link to Contact page |

---

#### `services.html` — Services Hub

| Section | Feature |
|---------|---------|
| **Page Hero** | Animated background, headline, subtitle |
| **Service Cards** | Three large featured cards linking to sub-pages — Solar, Borehole, Irrigation |
| **Process Overview** | Horizontal scroll or numbered step timeline (Survey → Design → Install → Support) |
| **FAQ Accordion** | Common client questions, animated expand/collapse |
| **CTA** | "Request a Service Quote" |

---

#### `solar.html` / `borehole.html` / `irrigation.html` — Service Detail Pages

Each follows the same template:

| Section | Feature |
|---------|---------|
| **Hero** | Service-specific headline, icon, short intro |
| **Service Items** | Card grid per sub-service with icon, title, full description |
| **Benefits** | Icon list — why this service matters |
| **Related Services** | Cross-links to other service pages |
| **Quote CTA** | Prominent call-to-action form link |

---

#### `portfolio.html` — Portfolio

| Section | Feature |
|---------|---------|
| **Filter Bar** | Category toggle — All / Solar / Borehole / Irrigation |
| **Project Grid** | Masonry or equal-height card grid, image + title + location + type. Get all the project files/gallery from the images folder. |
| **Project Modal** | Lightbox-style detail view per project — description, images, outcome |
| **CTA** | "Start Your Project" link to Contact |

---

#### `contact.html` — Contact & Quote

| Section | Feature |
|---------|---------|
| **Contact Details** | Phone, email, website — icon-led layout |
| **Quote Form** | Full-featured form: Name, Email, Phone, Service Type (dropdown), Message, honeypot field (hidden), GSAP form validation feedback |
| **PHP Handler** | `send_form.php` — server-side validation, email dispatch, honeypot check |
| **WhatsApp CTA** | Prominent WhatsApp floating button + inline CTA |
| **Map Embed** | Google Maps embed for office/service area (Zimbabwe) |

---

#### `404.html` — Custom Error Page

- Animated SVG illustration (water drop cracked)
- "Page not found" messaging
- Links back to Home and Services

---

### Global / Cross-Page Elements

| Element | Description |
|---------|-------------|
| **Loading Spinner** | Full-screen branded animated spinner (water-drop.gif) on every page load, fades out after DOM ready |
| **Scroll Progress Bar** | Thin gradient (blue-to-green) bar at top of viewport showing page scroll progress |
| **Scroll-to-Top Button** | Fixed bottom-right, appears after 300px scroll, smooth scroll to top |
| **WhatsApp Float Button** | Fixed bottom-left, WhatsApp green icon, links to `wa.me/2637796959` |
| **Dark/Light Toggle** | Top-right navbar toggle, persisted in `localStorage`, CSS class swap on `<html>` |
| **Custom Cursor** | Circular cursor with blue/green trail — scales up on hover over interactive elements |
| **Reduced Motion Toggle** | Accessible toggle in settings or footer — disables GSAP/AOS when activated |
| **Developer Credit** | Footer: "Powered with ❤ by Blaxium (blaxium.com)" — every page |

---

## 7. Must-Dos & Don'ts

### Must-Dos

- **DO** extract and use only the exact brand colors from the official logo (`#1E9FD8`, `#4CBB3C`, `#5FCE45`, `#2A7A2A`)
- **DO** use semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) on every page for accessibility and SEO
- **DO** include a unique `<title>`, `<meta name="description">`, Open Graph, and Twitter Card meta tags on every single page
- **DO** add JSON-LD structured data (LocalBusiness schema) on the homepage and contact page
- **DO** include honeypot fields on every form — a hidden input that bots fill but humans ignore; reject submissions where it is filled
- **DO** lazy-load all images using `loading="lazy"` and serve appropriately sized images (WebP preferred)
- **DO** implement `prefers-reduced-motion` media query to disable all animations for users who need it
- **DO** keep all GSAP animations hardware-accelerated using `will-change: transform` and `transform`/`opacity` only (never `top`, `left`, `width`)
- **DO** add `rel="noopener noreferrer"` to all external links
- **DO** use `aria-label` on all icon-only buttons (WhatsApp, scroll-to-top, theme toggle)
- **DO** validate all PHP form inputs server-side — never trust client-side validation alone
- **DO** minify CSS, JS, and HTML before deployment using build tools or manual minification
- **DO** use CDN-hosted libraries (Bootstrap, GSAP, AOS, Three.js) to leverage browser caching
- **DO** compress all images to < 150KB per image without visible quality loss
- **DO** include a `sitemap.xml` and `robots.txt` in the project root
- **DO** add developer credit ("Powered with ❤ by Blaxium") in the footer of every page

### Don'ts

- **DON'T** use emojis anywhere in the UI — use Phosphor or Lucide icons instead
- **DON'T** use purple gradients, generic Inter/Roboto fonts, or template-looking card layouts
- **DON'T** use heavy full-screen video backgrounds — they break mobile performance
- **DON'T** use jQuery — it is unnecessary overhead; use vanilla JS for all DOM interactions
- **DON'T** animate using `left`, `top`, `width`, `height`, or `margin` — always use `transform` and `opacity`
- **DON'T** load all JavaScript synchronously in the `<head>` — defer non-critical scripts
- **DON'T** hardcode colors in individual CSS rules — always reference CSS custom properties (`var(--color-primary)`)
- **DON'T** use placeholder stock images of American or European houses/people — source African/Zimbabwean context imagery
- **DON'T** expose the PHP email address in frontend source code — handle it server-side only
- **DON'T** use `!important` in CSS except as a last resort and with a comment explaining why
- **DON'T** rely on JavaScript for primary content — all text, headings, and navigation must be visible without JS (SEO + accessibility)
- **DON'T** skip the `404.html` — broken links damage SEO and user trust
- **DON'T** use `<table>` for layout — CSS Grid and Flexbox only
- **DON'T** skip `alt` text on any `<img>` element
- **DON'T** deploy without testing on a real mobile device — browser dev tools alone are not sufficient

---

## 8. Development Guidelines

### File & Folder Structure

```
bluedropsolar.com/
├── index.html
├── about.html
├── services.html
├── solar.html
├── borehole.html
├── irrigation.html
├── portfolio.html
├── contact.html
├── 404.html
├── send_form.php
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── css/
│   │   ├── main.css          ← Core styles, CSS variables, layout
│   │   ├── animations.css    ← GSAP/AOS support styles
│   │   ├── dark-mode.css     ← Dark theme overrides
│   │   └── responsive.css    ← Media queries
│   ├── js/
│   │   ├── main.js           ← Global inits (cursor, loader, scroll-top, theme)
│   │   ├── animations.js     ← GSAP timelines and ScrollTrigger scenes
│   │   ├── three-hero.js     ← Three.js hero background
│   │   └── contact.js        ← Form validation and submission
│   ├── images/
│   │   ├── logo/             ← All logo variants (light, dark, favicon)
│   │   ├── hero/             ← Hero background images per page
│   │   ├── services/         ← Service section images
│   │   └── portfolio/        ← Project gallery images
│   └── fonts/                ← (Optional) Self-hosted font fallback
└── .htaccess                 ← Caching headers, HTTPS redirect, clean URLs
```

### CSS Architecture

- Use CSS custom properties for the entire design token system (colors, spacing, type scale, radius, shadow)
- Follow BEM naming convention for component classes (`.card__title`, `.btn--primary`)
- Mobile-first media queries: base styles = mobile, `@media (min-width: 768px)` for tablet and up
- Dark mode implemented via `[data-theme="dark"]` attribute on `<html>`, toggled by JS, stored in `localStorage`

### JavaScript Architecture

- All JS as ES6+ modules using `<script type="module">` where possible
- No jQuery — vanilla JS and the GSAP API only
- GSAP ScrollTrigger registered globally in `animations.js`
- Three.js scene isolated in `three-hero.js` with a graceful fallback (CSS gradient) if WebGL is unavailable
- Form honeypot: `<input type="text" name="website_url" tabindex="-1" autocomplete="off">` styled with `display:none` via CSS

### Performance Checklist (pre-deployment)

- [ ] All images converted to WebP, compressed below 150KB
- [ ] CSS and JS minified
- [ ] `defer` attribute on all non-critical `<script>` tags
- [ ] `preconnect` hints for Google Fonts and CDN domains in `<head>`
- [ ] `.htaccess` gzip compression and browser cache headers configured
- [ ] Lighthouse audit run — Performance, Accessibility, Best Practices, SEO all above 90
- [ ] Three.js WebGL fallback tested with WebGL disabled
- [ ] Reduced motion preference tested
- [ ] All forms tested with real email delivery
- [ ] All internal links verified (no 404s)
- [ ] `sitemap.xml` submitted to Google Search Console

---

## 9. Skills Required

| Skill | Level | Purpose |
|-------|-------|---------|
| Semantic HTML5 | Advanced | Accessible, SEO-correct page structure |
| CSS3 / Custom Properties | Advanced | Design system, dark mode, responsive layout |
| Bootstrap 5 | Intermediate | Grid system, utility classes, responsive components |
| Vanilla JavaScript (ES6+) | Advanced | DOM manipulation, event handling, theme toggle, form logic |
| GSAP 3 + ScrollTrigger | Advanced | All scroll-driven and entrance animations |
| AOS (Animate on Scroll) | Intermediate | Simple reveal animations as GSAP fallback |
| Three.js | Intermediate | Hero section WebGL particle/water animation |
| PHP (form handling) | Intermediate | Server-side form processing, honeypot validation, email dispatch |
| SEO (on-page) | Advanced | Meta tags, JSON-LD, sitemap, keyword targeting |
| Web Performance Optimization | Advanced | Image optimization, caching, lazy loading, Lighthouse tuning |
| UI/UX Design Principles | Advanced | Layout, spacing, visual hierarchy, CTA placement |
| Cross-Browser Testing | Intermediate | Chrome, Firefox, Safari, Edge, iOS, Android |
| cPanel / CyberPanel Deployment | Intermediate | File upload, .htaccess config, PHP mail setup |
| Git / Version Control | Intermediate | Source management, deployment workflow |
| Accessibility (WCAG 2.1 AA) | Intermediate | ARIA labels, keyboard nav, contrast ratios, motion prefs |

---

## 10. SEO Strategy

### Target Keywords

| Keyword | Intent | Priority |
|---------|--------|---------|
| solar installation Zimbabwe | Commercial | High |
| borehole drilling Zimbabwe | Commercial | High |
| solar panels Zimbabwe prices | Transactional | High |
| irrigation systems Zimbabwe | Commercial | High |
| solar water pump Zimbabwe | Commercial | High |
| borehole rehabilitation Zimbabwe | Commercial | Medium |
| off-grid solar Zimbabwe | Informational | Medium |
| drip irrigation Zimbabwe | Informational | Medium |
| Bluedrop Solar | Brand | High |

### On-Page SEO Implementation

- Unique `<title>` tag per page: `{Page Topic} | Bluedrop Solar & Irrigation Zimbabwe`
- Meta descriptions: 150–160 characters, include primary keyword and CTA
- H1 per page — one only, keyword-rich
- H2/H3 hierarchy throughout all body content
- Image `alt` text: descriptive, keyword-included where natural
- Internal linking: every service page links to related service pages and contact
- JSON-LD LocalBusiness schema on homepage and contact page:
  - Name, address (Zimbabwe), phone, email, URL, services offered, geo coordinates

### Technical SEO

- `sitemap.xml` listing all pages with `<lastmod>` dates
- `robots.txt` allowing all crawlers, pointing to sitemap
- Canonical `<link rel="canonical">` on every page to avoid duplicate content
- HTTPS enforced via `.htaccess` redirect
- Clean URLs via `.htaccess` rewrite rules (`/solar` instead of `/solar.html`)
- Open Graph and Twitter Card metadata for all pages (social sharing previews)
- Page load time target: < 2.5 seconds on 4G mobile (Core Web Vitals)

---

## 11. Deployment Notes

### Hosting Environment

- **Platform:** CyberPanel (cPanel-compatible)
- **Server:** Apache with `.htaccess` support
- **PHP Version:** 7.4+ (for `mail()` function or PHPMailer if SMTP is available)
- **SSL:** Let's Encrypt via CyberPanel (must be active before launch)
- **File Upload:** via cPanel File Manager or FTP (FileZilla)

### Pre-Launch Checklist

- [ ] Domain `bluedropsolar.com` pointing to correct server IP (DNS A record)
- [ ] SSL certificate active and HTTPS enforced
- [ ] PHP mail function tested — contact form delivers to `sales@bluedropsolar.com`
- [ ] `.htaccess` gzip and cache headers active
- [ ] Google Analytics 4 tracking code installed on all pages
- [ ] Google Search Console property verified, sitemap submitted
- [ ] All image assets uploaded and paths verified
- [ ] 404 custom error page configured in `.htaccess` (`ErrorDocument 404 /404.html`)
- [ ] Final Lighthouse audit on live URL — all scores above 90
- [ ] Mobile test on physical Android and iOS device

---

## Appendix: Module Development Order

Recommended build sequence for phased delivery:

| Phase | Modules | Priority |
|-------|---------|---------|
| 1 | Design system (CSS variables, typography, colors, dark mode), global components (navbar, footer, loader, scroll-top, WhatsApp button, cursor) | Foundation |
| 2 | `index.html` — full homepage including Three.js hero, stats, services grid, CTA | Core |
| 3 | `about.html`, `services.html` | Brand & SEO |
| 4 | `solar.html`, `borehole.html`, `irrigation.html` | SEO & Leads |
| 5 | `contact.html` + `send_form.php` with honeypot, validation, email | Conversion |
| 6 | `portfolio.html` with filter and lightbox | Social Proof |
| 7 | `404.html`, `sitemap.xml`, `robots.txt`, `.htaccess` | Technical |
| 8 | Performance audit, SEO audit, cross-browser/device testing, deployment | Launch |

---

*Document prepared by Blaxium (blaxium.com) — Powered with ❤ by Blaxium*

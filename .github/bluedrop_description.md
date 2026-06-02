# Bluedrop Solar & Irrigation — Website Project Description
**Version 2.0 — Updated**

> **Developer Credits:** Powered with ❤️ by Blaxium ([blaxium.com](https://blaxium.com)) — to appear in the footer of every page.

---

## 1. Project Objective & Goals

### About the Company
**Bluedrop – Solar & Irrigation** is a Zimbabwean company specializing in solar energy, borehole drilling, and water infrastructure solutions. The company provides reliable and sustainable systems for homes, businesses, farms, institutions, and communities — helping clients overcome power and water challenges through practical, high-quality solutions tailored to local needs. Contact: +263 77 969 5961 | +263 715 204 072 | sales@bluedropsolar.com | www.bluedropsolutions.co.zw

### Primary Objective
Design and deploy a world-class, fully animated, SEO-first corporate website for Bluedrop Solar & Irrigation. The website must outrank competitors on every major search engine and convert visitors into qualified leads through clear service pages, interactive tools, and WhatsApp-driven CTAs.

### Strategic Goals
- Establish Bluedrop as the #1 solar and irrigation authority in Zimbabwe online.
- Generate inbound leads via service pages, solar sizing calculators, borehole cost estimators, and WhatsApp CTAs.
- Educate the market with a blog and resource tools, building trust and organic search authority.
- Present a professional, modern brand identity that matches the quality of services delivered.
- Provide a fast, seamless experience across all devices — desktop, tablet, and mobile.
- Deploy on CyberPanel (LiteSpeed) for maximum server-side performance.

---

## 2. Brand Identity

### Primary Color Palette (extracted from official logo)

| Role | Color Name | Hex | Usage |
|------|-----------|-----|-------|
| Primary Blue | Bluedrop Blue | `#1A73E8` | "BLUE" wordmark, CTAs, links, headings |
| Primary Green | Leaf Green | `#4CAF50` | "DROP" wordmark, accents, icons |
| Gradient Green Dark | Drop Gradient Dark | `#2E7D32` | Drop icon bottom, hover states |
| Gradient Green Light | Drop Gradient Light | `#66BB6A` | Drop icon top, highlights |
| Dark Background | Near Black | `#0A0A0A` | Logo background, dark hero sections |
| Neutral Gray | Subtitle Gray | `#9E9E9E` | "SOLAR & IRRIGATION" subtitle, body text |
| White | Pure White | `#FFFFFF` | Page backgrounds, card backgrounds |

### Gradient Definitions
- **Brand Gradient (Vertical):** `linear-gradient(180deg, #66BB6A 0%, #2E7D32 100%)` — water drop icon
- **Hero Gradient:** `linear-gradient(135deg, #0A0A0A 0%, #1A2A1A 100%)` — dark hero sections
- **Button Gradient:** `linear-gradient(90deg, #1A73E8 0%, #4CAF50 100%)` — primary CTA buttons

### Typography
- **Primary Font:** Inter (Google Fonts) — clean, modern, highly legible
- **Heading Weight:** 700–800
- **Body Weight:** 400–500
- **Accent / Taglines:** Montserrat 600 — section subtitles and captions
- **Monospace (calculators):** JetBrains Mono — numeric outputs in tools

### Logo Usage Rules
- Always use `official-logo2.png` (horizontal version) in the navbar.
- Use `official-logo.png` (square version) as favicon and social share thumbnail.
- Minimum clear space: equal to the height of the letter "B" in "BLUE" on all sides.
- Never place the logo on a busy background without a semi-transparent overlay.

### Brand Voice
Professional, solution-oriented, locally grounded. Speak to Zimbabwean farmers, homeowners, and businesses. Avoid jargon. Lead with outcomes: water security, energy independence, cost savings. Core values to reflect: **Integrity, Professionalism, Sustainability, Innovation.**

---

## 3. Tech Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Markup | HTML5 (semantic) | SEO, accessibility, structured data |
| Styling | CSS3 + Bootstrap 5.3 | Responsive grid, utility classes, cross-browser |
| Animation | GSAP 3 (GreenSock) | Scroll-driven, timeline, GPU-accelerated animations |
| Scroll Reveal | AOS (Animate on Scroll) | Lightweight scroll-triggered fade/slide effects |
| 3D / WebGL | Three.js r158 | Immersive hero water-particle or globe element |
| Sliders | Swiper.js 11 | Logo carousel, testimonials, portfolio gallery |
| PDF Export | jsPDF 2.5 + html2canvas | Borehole quote PDF with logo and branding |
| Icons | Font Awesome 6 Free | Consistent icon set (no emojis) |
| Fonts | Google Fonts (Inter + Montserrat) | CDN-served typography |
| Form Protection | Honeypot fields (HTML) | Bot spam prevention, no CAPTCHA friction |
| Hosting | CyberPanel (OpenLiteSpeed) | Superior caching, fast TTFB, free SSL |
| Caching | .htaccess + LiteSpeed Cache | Browser caching, GZIP/Brotli compression |

No frontend frameworks (Vue/React) — keeps the project CyberPanel-friendly, zero build steps, easy client handover.

---

## 4. System & Data Workflow

```
[Visitor]
    → [CyberPanel / LiteSpeed] serves static HTML/CSS/JS
    → [Browser] loads page with lazy assets, AOS scroll animations, GSAP timelines
    → [Interactive Tools] run entirely in client-side JavaScript
         ├── Solar Calculator   → WhatsApp API link (wa.me pre-filled message)
         └── Borehole Estimator → WhatsApp API link + jsPDF export (branded quote)
    → [Contact Form]
         ├── Honeypot field silently blocks bots
         └── PHP mail() / PHPMailer SMTP → sales@bluedropsolar.com
    → [Blog Articles] → Static HTML in /news/ folder (no CMS required)
```

All pages are static HTML — no database, no CMS attack surface, lightning-fast delivery.

---

## 5. Site Architecture & Navigation

### Primary Navigation (Navbar)
```
Logo | Home | About | Services ▾ | Portfolio | Resources ▾ | Blog | Contact | [Get a Quote CTA Button]
```

### Services Dropdown Menu
```
Services
├── Solar Systems
├── Borehole & Water
├── Irrigation Systems
└── All Services
```

### Resources Dropdown Menu
```
Resources
├── Solar System Sizing Calculator
├── Borehole Cost Estimator
└── Blog / News
```

### Footer Navigation
```
Company: Home | About | Portfolio | Contact
Services: [All service pages]
Resources: Solar Calculator | Borehole Estimator | Blog
Contact: Phone | WhatsApp | Email | Address
```

---

## 6. Pages & Features

### 6.1 Home (`index.html`)
The flagship page. Sets the brand tone and funnels visitors toward services, tools, and contact.

- **Hero Section:** Full-screen animated background (Three.js water-particle effect or compressed hero video). Headline: *"Clean Energy. Pure Water. Limitless Growth."* Two CTAs: `Explore Services` + `Get a Free Quote`.
- **Services Overview Strip:** 3-column icon grid — Solar Energy, Borehole & Water, Irrigation. Each links to the Services overview page.
- **Why Bluedrop:** 4-card values grid (Integrity, Professionalism, Sustainability, Innovation) with scroll-triggered animations.
- **Stats Counter:** Animated numbers — Projects Completed, Happy Clients, Years of Experience.
- **Mission Statement Banner:** Full-width gradient banner with mission quote.
- **Featured Tools:** Preview cards for Solar Calculator and Borehole Estimator.
- **Resources Section:** 3 preview cards — Solar Calculator, Borehole Estimator, Blog/News.
- **Testimonials Slider:** Swiper.js with client quotes.
- **Client Logo Carousel:** Headline: *"Our Footprint of Trust"* — auto-playing, pause on hover.
- **Blog Preview:** 3 latest articles in a card grid.
- **CTA Banner:** *"Ready to harness the sun?"* + WhatsApp button.
- **Footer.**

---

### 6.2 About (`about.html`)
Tells the Bluedrop story, establishes trust, and connects to the team and values.

- **About Hero:** Page header with brand gradient overlay.
- **Our Story:** Two-column layout — text left, imagery right. Content drawn from company profile.
- **Mission & Vision:** Side-by-side cards with icon accents.
  - *Mission:* To provide reliable, sustainable, and cost-effective solar and water infrastructure solutions that improve everyday life, support productivity, and empower communities across Zimbabwe.
  - *Vision:* To become one of Zimbabwe's most trusted and innovative providers of renewable energy and water infrastructure solutions.
- **Our Values:** 4-card grid with icon animations on scroll — Integrity, Professionalism, Sustainability, Innovation.
- **Why Choose Us:** 4 differentiators — Proven Experience, Efficient Processes, Professional Team, Technology-Driven Solutions.
- **Meet the Team:** Profile cards with hover micro-interactions.
- **Certifications & Partners:** Logo strip.
- **Client Logo Carousel:** *"Our Footprint of Trust."*
- **CTA Section.**
- **Footer.**

---

### 6.3 Services Overview (`services.html`)
Hub page listing all services with brief descriptions and links to individual service pages.

- **Services Hero:** Animated section header.
- **3-Category Grid:** Solar Energy Solutions | Borehole & Water Solutions | Irrigation Support Solutions — each category as a section with sub-service cards.
- **Each Card:** Icon, service name, one-line description, `Learn More` button linking to the individual service page.
- **Process Timeline:** 5-step horizontal timeline: *Consultation → Survey → Design → Install → Support.*
- **Client Logo Carousel.**
- **FAQ Accordion:** Common questions spanning all service areas.
- **Footer.**

---

### Individual Service Pages (3 pages)

Each service page follows the same template structure:

**Template Structure:**
1. Hero banner with service name + background image + breadcrumb
2. Service description (2–3 paragraphs from company profile content)
3. Key benefits (3–4 icon cards)
4. How it works (numbered steps)
5. Who it's for (target customer types — residential, commercial, agricultural, institutional)
6. Related services (3 cards linking to related service pages)
7. FAQ accordion (3–5 relevant questions)
8. CTA section — WhatsApp + Get a Quote button
9. Footer

**Service Pages:** 
*categorize all the following into the 3 main service pages accordingl to the 3 main services*

| Service Name | Category |
|-------------|----------|
| Solar Power Systems (1kVA – 15kVA+) | Solar |
| Solar Maintenance & Repairs | Solar |
| Solar Water Pumping Systems | Solar |
| Solar Power Consultations & Load Assessments | Solar |
| Borehole Survey & Site Assessment | Borehole |
| Borehole Drilling & Casing | Borehole |
| Water Tank & Pump Installation | Borehole |
| Borehole Rehabilitation & Maintenance | Borehole |
| Solar-Powered Irrigation Pumping | Irrigation |
| Water Transfer Systems | Irrigation |
| Basic Drip Irrigation Support | Irrigation |
| Farm & Mine Water Distribution Infrastructure | Irrigation |

---

### 6.4 Portfolio (`portfolio.html`)
Showcases completed projects to build credibility. 
*all the project images will be in the 'assets/images/projects' folder

- **Filter Gallery:** Projects filterable by category — Solar, Borehole, Irrigation, Commercial, Residential — CSS + JS filtering.
- **Project Cards:** Image, title, location (city/province), brief outcome description.
- **Hover Overlay:** Reveals `View Project` button with project category tag.
- **Lightbox Modal:** Click card to open full project details (scope, client type, results).
- **Client Logo Carousel.**
- **Footer.**

---

### 6.5 Contact (`contact.html`)
Redesigned lead-capture page with Bluppy mascot as the welcoming presence.

- **Split-Screen Layout:** Contact form left | Bluppy mascot right (large, prominent, non-intrusive).
- **Bluppy (`mr-bludrop.png`):** Mascot named *"Bluppy"* — displayed large beside the form as a friendly character.
- **Contact Form Fields:** Name, Email, Phone, Subject (dropdown: Solar, Borehole, Irrigation, General), Message. Hidden honeypot field.
- **Social Media Platforms: https://www.facebook.com/share/1AxCgVs722/?mibextid=wwXIfr, https://www.instagram.com/bluedropsolar_irrigation?igsh=MXhuOXczbjM1bXltYg%3D%3D&utm_source=qr, https://linkedin.com/company/bluedropsolutions
- **Form Submission:** PHP backend sends to sales@bluedropsolar.com.
- **Contact Info Cards:** Phone (+263 77 969 5961 | +263 715 204 072), Email (sales@bluedropsolar.com), Website (www.bluedropsolutions.co.zw), WhatsApp.
- **Embedded Map:** Static map / Google Maps iframe of office location.
- **Client Logo Carousel.**
- **Footer.**

---

### 6.6 Solar Calculator (`solar.html`)
Interactive tool that helps users size a solar system and generates a WhatsApp quote request.

- **Appliance Input Table:** Dynamic rows — appliance name, quantity, wattage (W), daily usage hours. Add/remove rows.
- **Real-Time Calculation:** Total Wh/day, recommended solar panel wattage, battery capacity (Ah at 12V/24V/48V), inverter size — updates live without page reload.
- **Results Panel:** Styled output card with all calculated values and brief explanation.
- **WhatsApp CTA:** Generates a pre-formatted WhatsApp message to Bluedrop with full appliance list and system specs.
- **Footer.**

---

### 6.7 Borehole Estimator (`borehole.html`)
Comprehensive pricing tool with PDF export, tailored to Zimbabwean pricing context.

**Section Order:**

1. **Hydrogeological Survey (shown first):**
   - Basic Resistivity Survey (PQWT or ADMT) — $100
   - Resistivity + Remote Sensing — $380
   - Resistivity Survey + VES — $550

2. **Drilling Depth Slider:** 40m to 250m. Price: $900 at 40m, +$150 per additional 5m.

3. **Casing Type:**
   - uPVC Class 6 Standard — $5/m
   - uPVC Class 6 Double Casing — $30/m
   - uPVC Class 9/10 Standard — $10/m
   - uPVC Class 9/10 Double Casing — $45/m

4. **Pump Type:**
   - DC Submersible — $100–$350
   - AC Submersible — $150–$450
   - Booster Pump — $130–$380

5. **Water Tank:**
   - 2,500L + Stand — $450
   - 5,000L + Stand — $750
   - 10,000L + Stand — $1,750

6. **Additional Services:** Water testing checkbox, drilling permit checkbox.

7. **Location Toggle:** Urban / Rural.

8. **Live Itemised Breakdown:** Table updating in real time showing each component and sub-total.

9. **Two Action Buttons:**
   - Send via WhatsApp — pre-formatted message with full itemised quote.
   - Export as PDF — jsPDF with Bluedrop logo, company contact details, itemised quote table, branded footer.

---

### 6.8 Blog / News (`news/index.html` + 5 article pages)

- **Listing Page:** Card grid — article thumbnail, title, author, category tag. No dates. No view counts.
- **Navigation & Footer:** Blog/News link added to all page navbars and footers.

**5 Article Pages** (saved in `/news/`):

| File | Title | Author |
|------|-------|--------|
| `solar-system-sizing-guide.html` | How to Size a Solar System for Your Zimbabwe Home | B. Guvava |
| `borehole-drilling-zimbabwe.html` | Borehole Drilling in Zimbabwe: What You Need to Know Before You Drill | M. Mapepa |
| `drip-vs-flood-irrigation.html` | Drip Irrigation vs. Flood Irrigation: Which Saves More Water? | B. Guvava |
| `borehole-pump-servicing-signs.html` | 5 Signs Your Borehole Pump Needs Servicing | M. Mapepa |
| `solar-water-pumping-guide.html` | Solar-Powered Water Pumping: The Complete Guide for Zimbabwean Farmers | B. Guvava |

Each article includes: SEO meta tags, Open Graph tags, Article JSON-LD schema, author bio with Bluedrop company details, relevant in-page images, natural mentions of Bluedrop services.

---

## 7. Global Components (All Pages)

| Component | Description |
|-----------|-------------|
| **Navbar** | Sticky. Transparent on hero, solid on scroll. Logo + nav links + Services dropdown + Resources dropdown + `Get a Quote` CTA button. Mobile hamburger menu. |
| **Scroll Progress Bar** | Thin gradient bar (blue-to-green, `#1A73E8` → `#4CAF50`) at the very top of every page, tracks scroll percentage. |
| **Page Loader** | `water-drop.gif` animated spinner on every page load. Fades out on `DOMContentLoaded`. |
| **Scroll-to-Top Button** | Fixed bottom-right. Appears after 300px scroll. Smooth scroll to top on click. |
| **WhatsApp Button** | Fixed bottom-left. Links to Bluedrop WhatsApp (+263 77 969 5961). Always visible. |
| **Custom Cursor** | Subtle trailing dot effect on desktop. Falls back gracefully on touch devices. |
| **Reduced Motion Toggle** | Accessible switch in footer to pause all animations for motion-sensitive users. |
| **Honeypot Fields** | Hidden field on all forms — silently discards bot submissions. |
| **Developer Credits** | Footer of every page: *"Powered with ❤️ by Blaxium (blaxium.com)"* |
| **Footer** | 4-column: Company info + Quick links + All Services + Contact details + Social icons. Blog/News link. Copyright line. |

---

## 8. SEO Strategy

### On-Page SEO (Every Page)
- Unique `<title>` tag: `[Page Topic] | Bluedrop Solar & Irrigation Zimbabwe`
- Meta description (150–160 chars) — benefit-focused, keyword-rich.
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`.
- Twitter Card meta tags.
- Canonical URLs.
- H1 → H2 → H3 hierarchy — one H1 per page only.
- Alt text on every image.
- Internal linking between related pages and service pages.

### Structured Data (JSON-LD)
- `LocalBusiness` schema on all pages — company name, address (+263 77 969 5961), email (sales@bluedropsolar.com), geo, opening hours.
- `Article` schema on all blog pages.
- `FAQPage` schema on Services and individual service pages.
- `Service` schema on each individual service page.
- `WebSite` + `SearchAction` schema on homepage.

### Technical SEO
- `sitemap.xml` listing all pages, submitted to Google Search Console.
- `robots.txt` — allows all crawlers, blocks `/assets/`, `/php/`.
- LiteSpeed `.htaccess` GZIP/Brotli + 1-year browser cache on static assets.
- Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1.
- All images in **WebP format** with explicit `width` and `height`.
- `loading="lazy"` on all below-the-fold images and iframes.
- `<link rel="preload">` on hero image, critical fonts, above-the-fold CSS.

### Local SEO — Zimbabwe Focus
Target keywords: `solar installation Zimbabwe`, `borehole drilling Harare`, `solar irrigation Zimbabwe`, `borehole cost Zimbabwe`, `solar panel company Bulawayo`, `water pump installation Zimbabwe`, `borehole survey Zimbabwe`.

NAP (Name, Address, Phone) consistent across all pages, Google Business Profile, and structured data.

---

## 9. Performance Requirements

| Metric | Target |
|--------|--------|
| PageSpeed Mobile | 85+ |
| PageSpeed Desktop | 95+ |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Total Page Weight (Home) | < 1.5MB |

- Images: WebP, quality 80%, explicit dimensions.
- Hero video: compressed MP4 + WebM with static poster image fallback.
- GSAP and Three.js loaded with `defer`.
- AOS and Swiper.js loaded only on pages that use them.
- CSS minified; critical path CSS inlined.

---

## 10. Accessibility

- WCAG 2.1 AA compliance target.
- All interactive elements keyboard-navigable.
- ARIA labels on all icon-only buttons.
- Color contrast ratio ≥ 4.5:1 for all body text.
- `prefers-reduced-motion` media query respected by GSAP and AOS.
- Manual Reduced Motion Toggle in footer.
- Skip-to-content link for screen readers.

---

## 11. Do's and Don'ts

### DO
- Use brand colors (`#1A73E8` blue, `#4CAF50`/`#2E7D32` greens) consistently throughout.
- Use Font Awesome 6 icons only — never emojis.
- Maintain generous whitespace and clean, minimal card layouts.
- Keep gradients moderate — brand two-color gradient only.
- Include WhatsApp as the primary contact CTA on every page.
- Write all copy in plain, accessible English for Zimbabwean audiences.
- Lazy-load every image not in the initial viewport.
- Include the `water-drop.gif` loading spinner on every page.
- Add `alt` text to every image.
- Test on Chrome, Firefox, Safari, Android, and iOS.
- Include `<noscript>` fallbacks for critical content.
- Follow exact logo color standards — do not recolor the logo.
- Add developer credits on every page footer.

### DON'T
- Use emojis anywhere on the site.
- Use a dark/light theme toggle — the site uses a single light-mode theme only.
- Create Terms of Service, Privacy Policy, Careers, or 404 pages.
- Use jQuery — Bootstrap 5 and GSAP handle all interactivity natively.
- Use placeholder Lorem Ipsum text in any deliverable.
- Use colors outside the brand palette without approval.
- Use tables for layout — CSS Grid and Flexbox only.
- Add unnecessary third-party scripts that slow page load.
- Use inline styles — all styles in external CSS files.
- Overload pages with simultaneous animations — stagger and pace all GSAP timelines.

---

## 12. File Structure

```
bluedrop-website/
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── solar.html
├── borehole.html
├── sitemap.xml
├── robots.txt
├── .htaccess
├── services/
│   ├── solar.html
│   ├── borehole.html
│   ├── irrigation.html
│   └── services.html
├── news/
│   ├── index.html
│   ├── solar-system-sizing-guide.html
│   ├── borehole-drilling-zimbabwe.html
│   ├── drip-vs-flood-irrigation.html
│   ├── borehole-pump-servicing-signs.html
│   └── solar-water-pumping-guide.html
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   └── animations.css
│   ├── js/
│   │   ├── main.js
│   │   ├── solar-calculator.js
│   │   ├── borehole-calculator.js
│   │   └── animations.js
│   ├── img/
│   │   ├── logo/
│   │   │   ├── official-logo.png
│   │   │   └── official-logo2.png
│   │   ├── clients/
│   │   ├── projects/
│   │   ├── blog/
│   │   └── mr-bludrop.png
│   └── video/
│       ├── hero.mp4
│       └── hero.webm
└── php/
    └── contact-form.php
```

---

## 13. Hosting & Deployment (CyberPanel)

- **Server:** CyberPanel (OpenLiteSpeed)
- **PHP Version:** 8.1+
- **SSL:** Let's Encrypt (auto-configured in CyberPanel)
- **Domain:** bluedropsolar.com
- **Cache:** LiteSpeed Cache + `.htaccess` rules
- **Contact Form:** PHPMailer with SMTP (Gmail or Zoho SMTP)
- **Deployment:** FTP/SFTP or Git pull via CyberPanel File Manager

### `.htaccess` Performance Config
```apache
# GZIP Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
```

---

## 14. Phase Delivery Plan

| Phase | Deliverables | Priority |
|-------|-------------|----------|
| **Phase 1** | Global components (navbar with dropdowns, footer, loader, scroll bar, scroll-to-top, WhatsApp button) + Home page | Critical |
| **Phase 2** | About page + Services overview page | High |
| **Phase 3** | All 12 individual service pages (using shared template) | High |
| **Phase 4** | Portfolio page | High |
| **Phase 5** | Contact page with Bluppy mascot redesign | High |
| **Phase 6** | Solar Calculator (`solar.html`) | High |
| **Phase 7** | Borehole Estimator (`borehole.html`) with PDF export | High |
| **Phase 8** | Blog/News listing + 5 SEO articles | Medium |
| **Phase 9** | Performance optimization — WebP images, lazy load, caching, service worker | Medium |
| **Phase 10** | SEO audit — sitemap, structured data, all meta tags, final QA & PageSpeed test | Critical |

---

*Document Version: 2.0 — Bluedrop Solar & Irrigation Website Project*
*Powered with ❤️ by Blaxium ([blaxium.com](https://blaxium.com))*

**You are a senior web developer and SEO specialist. Your task is to implement the following 8 website improvements for Bluedrop Solar & Irrigation. For each issue, provide specific code, configuration, or structural changes. Use clean, professional, and minimalistic design principles. Prioritize performance, SEO, and user experience.**

# Issue 01: Performance Optimization
**Problem:** Slow loading due to HD video on homepage and large images across the site.
*Tasks:*
1. Implement lazy loading for all images and videos using loading="lazy" attribute.
2. Convert homepage video to a compressed format (e.g., WebM or MP4 with lower bitrate) and add a poster image.
3. Optimize all images: compress to WebP format with quality 80%, set explicit width/height to prevent layout shifts.
4. Add preload hints for critical assets (e.g., hero image, above-the-fold content).
5. Implement a caching strategy (e.g., service worker or .htaccess cache headers).

**Output:** Provide the updated HTML/CSS/JS code snippets and .htaccess rules.

-----
# Issue 02: Solar System Sizing Calculator
**Reference:** https://www.sonasolar.co.zw/p/solar-wattage-guide.html
*Tasks:*
1. Create a calculator on solar.html that matches the functionality of the reference but uses Bluedrop's brand identity (colors, logo, fonts).
2. Include fields: appliance selection, quantity, wattage, daily usage hours.
3. Calculate total watt-hours, recommended solar panel wattage, battery capacity, inverter size.
4. On submit, generate a preformatted WhatsApp message with all selected options and results.
5. Use JavaScript for real-time calculation and WhatsApp API link generation.

**Output:** Provide the full HTML form, CSS styling, and JavaScript logic.

-----
# Issue 03: Borehole Cost Estimator/Calculator
**References:** 
- https://afrotools.com/tools/borehole-cost/
- https://www.sonasolar.co.zw/p/borehole-drilling-calculator.html
- https://harare.boreholeexperts.co.zw/2022/03/the-exact-cost-or-price-of-drilling.html

*Tasks:*
1. Design a calculator for borehole.html tailored to Zimbabwean context, using USD$ prices only.
2. Include inputs: depth (meters), casing type, pump type, location (urban/rural), additional services (testing, permit).
3. Calculate total cost with itemized breakdown.
4. After calculation, provide two actions:
- Send quote request via WhatsApp with preformatted message.
- Export as PDF with Bluedrop logo, company details, and branding.
5. Use a library like jsPDF for PDF generation.

**Output:** Provide the HTML form, CSS, JavaScript logic, and PDF generation code.

-----
# Issue 04: Blog/News Page
*Tasks:*
1. Add a "Blog/News" navigation menu item and footer link on all pages.
2. Generate 5 timeless articles (no date, no views) with:
- Author: Bluedrop Admin
- Relevant images from assets/img/
- Mentions of Bluedrop products/services
- Company details in author bio or footer
- For authors use these names alternatively: Brian G., Munashe. M
3. Save each article as a separate HTML file in the news/ folder.
4. SEO each article: include meta title, description, keywords, Open Graph tags, and structured data (Article schema).

**Output:** Provide the navigation code, footer code, and 4 complete article HTML files with SEO metadata.

-----
# Issue 05: SSL/HTTPS Fix
**Problem:** SSL certificates installed but website not loading via HTTPS.
*Tasks:*
1. Fix the .htaccess file to force HTTPS redirection.
2. Ensure all internal links use relative paths or HTTPS.
3. Add HSTS header if possible.

**Output:** Provide the corrected .htaccess file content.

-----
# Issue 06: Client Logo Carousel
*Headline: "Our Footprint of Trust"*
*Tasks:*
1. Create an auto-playing logo carousel/slider using logos from assets/img/clients/.
2. Add the carousel to these pages: home, about, contact, services, portfolio.
3. Use a lightweight slider library (e.g., Swiper.js or Slick) with autoplay, pause on hover, and responsive design.

**Output:** Provide the HTML structure, CSS, and JavaScript initialization code.

-----
# Issue 07: Additional Resources and Menus
*Tasks:*
1. On the homepage, add a "Resources" section with preview cards/links to: Solar System Sizing Calculator, Borehole Cost Estimator, Blog/News.
2. In the navigation menu, organize these under a "Resources" dropdown or a separate "Tools" menu item.
3. Keep the design minimalistic and professional, matching Bluedrop's brand.

**Output:** Provide the HTML, CSS, and navigation menu code.

-----
# Issue 08: Contact Page Redesign with Mascot
*Tasks:*
1. Redesign the contact page (contact.html) with a clean, minimalistic, professional layout.
2. Add the mascot image assets/img/mr-bludrop.png in a prominent but non-intrusive position (e.g., next to the contact form or as a decorative element).
3. Ensure backend functionality (form submission, email sending) remains unchanged.
4. Use modern design: ample whitespace, clear typography, subtle colors.

**Output:** Provide the updated HTML and CSS code for the contact page.
-----

**Important: For all code outputs, use comments to explain key parts. Ensure all file paths are relative and consistent with the existing project structure. Provide a summary of changes for each issue.**
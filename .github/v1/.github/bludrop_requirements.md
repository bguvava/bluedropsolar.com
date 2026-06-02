**additional requirements for the website:**
-----
# Client Logo Carousel
*Headline: "Our Footprint of Trust"*
*Tasks:*
1. Create an auto-playing logo carousel/slider using logos from assets/img/clients/.
2. Add the carousel to these pages: home, about, contact, services, portfolio.
3. Use a lightweight slider library (e.g., Swiper.js or Slick) with autoplay, pause on hover, and responsive design.
4. Enlarge the logos on the slider of out past clients..so that they are really visible

**Output:** Provide the HTML structure, CSS, and JavaScript initialization code.

-----
# Additional Resources and Menus
*Tasks:*
1. On the homepage, add a "Resources" section with preview cards/links to: Solar System Sizing Calculator, Borehole Cost Estimator, Blog/News.
2. In the navigation menu, organize these under a "Resources" dropdown or a separate "Tools" menu item.
3. Keep the design minimalistic and professional, matching Bluedrop's brand.

**Output:** Provide the HTML, CSS, and navigation menu code.

-----
# Contact Page Redesign with Mascot
*Tasks:*
1. Redesign the contact page (contact.html) with a clean, minimalistic, professional layout.
2. Add the mascot image assets/img/mr-bludrop.png in a prominent but non-intrusive position (e.g., next to the contact form or as a decorative element).
3. Ensure backend functionality (form submission, email sending) remains unchanged.
4. Use modern design: ample whitespace, clear typography, subtle colors.
- Enlarge the size of the mascot and the name is Bluppy


**Output:** Provide the updated HTML and CSS code for the contact page.
-----
# Blog/News Page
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
# Performance Optimization
*Tasks:*
1. Implement lazy loading for all images and videos using loading="lazy" attribute.
2. Convert homepage video to a compressed format (e.g., WebM or MP4 with lower bitrate) and add a poster image.
3. Optimize all images: compress to WebP format with quality 80%, set explicit width/height to prevent layout shifts.
4. Add preload hints for critical assets (e.g., hero image, above-the-fold content).
5. Implement a caching strategy (e.g., service worker or .htaccess cache headers).

**Output:** Provide the updated HTML/CSS/JS code snippets.

-----
# Solar System Sizing Calculator
**Reference:** https://www.sonasolar.co.zw/p/solar-wattage-guide.html
*Tasks:*
1. Create a calculator on solar.html that matches the functionality of the reference but uses Bluedrop's brand identity (colors, logo, fonts).
2. Include fields: appliance selection, quantity, wattage, daily usage hours.
3. Calculate total watt-hours, recommended solar panel wattage, battery capacity, inverter size.
4. On submit, generate a preformatted WhatsApp message with all selected options and results.
5. Use JavaScript for real-time calculation and WhatsApp API link generation.

**Output:** Provide the full HTML form, CSS styling, and JavaScript logic.

-----
# Borehole Cost Estimator/Calculator
**References:** 
- https://afrotools.com/tools/borehole-cost/
- https://www.sonasolar.co.zw/p/borehole-drilling-calculator.html
- https://harare.boreholeexperts.co.zw/2022/03/the-exact-cost-or-price-of-drilling.html

Our Pricing:
- Drilling: 40m - $900, 50m - $1200, 60m - $1500, (Its $150 for every 5m…. $300 for every 10m and so on and so on)
- Casing: uPVC Class 6 Standard($5/metre), uPVC Class 6 Double Casing ($30/m), ⁠uPVC Class 9/10 Standard ( $10/metre), ⁠uPVC Class9/10 Double Casing ($45/metre)
- Remove steel and galvanized
- Under Pump type: DC Submersible ($100 - $350), AC Submersible ($150 - $450), Booster Pump ($130 - $380)
- Under Water tank: 2 500L + Stand - $450, 5 000L + Stand - $750, 10 000L + Stand - $ $1750, Remove 200L, 500L &1000L tanks

*Tasks:*
1. Design a calculator for borehole.html tailored to Zimbabwean context, using USD$ prices only. The depth slider should start at 40m to 250m
2. Include inputs: depth (meters), casing type, pump type, location (urban/rural), additional services (testing, permit).
3. Calculate total cost with itemized breakdown.
4. After calculation, provide two actions:
- Send quote request via WhatsApp with preformatted message.
- Export as PDF with Bluedrop logo, company details, and branding.
5. Use a library like jsPDF for PDF generation.

**Output:** Provide the HTML form, CSS, JavaScript logic, and PDF generation code.

=========================================================
Other requirements to include:
- At the very top of the project details Before the drilling slider add:
*Hydrogeological Survey Type:* 
	• Basic Resistivity Survey (PQWT or ADMT) - $100
	• Resistivity + Remote sensing - $380
	• Resistivity Survey + VES - $550
	




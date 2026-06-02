# Bluedrop Solar & Irrigation Website
## Complete Deployment & Customization Guide

**Project Version:** 1.0.0  
**Built by:** Blaxium (blaxium.com)  
**Date:** May 2026

---

## 📁 Project Structure

```
www.bluedropsolar.com/
├── index.html              # Homepage with hero, stats, services
├── about.html              # Company story, mission, vision, values
├── services.html           # Services hub (CREATE THIS)
├── solar.html              # Solar energy detail page (CREATE THIS)
├── borehole.html           # Borehole & water detail page (CREATE THIS)
├── irrigation.html         # Irrigation systems detail page (CREATE THIS)
├── portfolio.html          # Project gallery (CREATE THIS)
├── contact.html            # Contact form & information
├── 404.html                # Custom error page
├── css/
│   ├── variables.css       # Design tokens & CSS custom properties
│   ├── reset.css           # Browser normalization
│   ├── global.css          # Global styles & utilities
│   ├── components.css      # Reusable UI components
│   ├── pages.css           # Page-specific styles
│   └── animations.css      # Animation definitions
├── js/
│   └── main.js             # All interactive functionality
├── php/
│   └── send_form.php       # Contact form handler
├── assets/
│   ├── official-logo.png   # Company logo
│   ├── water-drop.gif      # Loading animation
│   ├── img/                # Icons and illustrations
│   └── projects/           # Portfolio images
└── .github/
    ├── project_design.md   # Full design specification
    └── bluedrop_company_profile.md
```

---

## 🚀 Deployment Instructions

### Step 1: Upload to cPanel/CyberPanel

1. **Compress the website folder** (exclude .github folder):
   ```bash
   zip -r bluedrop-website.zip * -x .github\*
   ```

2. **Log in to your cPanel** at your hosting provider

3. **Open File Manager** → Navigate to `public_html` (or your domain root)

4. **Upload** `bluedrop-website.zip`

5. **Extract** the zip file in the same directory

6. **Set permissions**:
   - Folders: 755
   - Files: 644
   - PHP files: 644

### Step 2: Configure PHP Form Handler

1. Edit `php/send_form.php`

2. Change line 69 to your email:
   ```php
   $to = 'your-email@example.com'; // Replace with your actual email
   ```

3. Test the form by submitting a test message

### Step 3: Configure .htaccess (Optional but Recommended)

Create a `.htaccess` file in your root directory:

```apache
# Enable RewriteEngine
RewriteEngine On

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove .html extension
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ $1.html [L]

# Custom 404 page
ErrorDocument 404 /404.html

# Enable Gzip Compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/x-icon "access plus 1 year"
</IfModule>
```

### Step 4: Verify Deployment

Visit the following URLs to confirm everything works:
- `https://bluedropsolar.com/` (Homepage)
- `https://bluedropsolar.com/about` (About page)
- `https://bluedropsolar.com/contact` (Contact form)
- `https://bluedropsolar.com/nonexistent-page` (Should show 404)

---

## 🎨 Customization Guide

### Updating Brand Colors

Edit `css/variables.css` (lines 8-16):
```css
:root {
  --color-primary: #1E9FD8;      /* Change main blue */
  --color-secondary: #4CBB3C;    /* Change main green */
  --color-gradient-start: #5FCE45;
  --color-gradient-end: #2A7A2A;
}
```

### Updating Contact Information

**Globally in all pages:**
1. Search for `+263 77 969 5961` and replace with your phone
2. Search for `sales@bluedropsolar.com` and replace with your email
3. Update WhatsApp link: `https://wa.me/263779695961` → `https://wa.me/YOURNUMBER`

### Updating Stats (Homepage)

Edit `index.html`, find `.stat-number` elements (around line 158):
```html
<span class="stat-number" data-count="500">0</span> <!-- Change 500 to your number -->
```

### Adding More Testimonials

Edit `index.html`, duplicate this block (around line 270):
```html
<div class="testimonial-card" data-aos="fade-up" data-aos-delay="100">
  <div class="testimonial-stars mb-md">...</div>
  <p class="testimonial-text mb-lg">Your testimonial text here</p>
  <div class="testimonial-author">
    <strong>Client Name</strong>
    <span class="text-sm text-tertiary">Title, Location</span>
  </div>
</div>
```

### Changing Logo

1. Replace `assets/official-logo.png` with your logo (recommended size: 500×200px, transparent PNG)
2. Update favicon: Replace `assets/img/droplet.png` (32×32px)

### Social Media Links

Edit footer section in all HTML files, find:
```html
<div class="footer-social">
  <a href="YOUR_FACEBOOK_URL" aria-label="Facebook">...</a>
  <a href="YOUR_TWITTER_URL" aria-label="Twitter">...</a>
  ...
</div>
```

---

## 📝 Creating Missing Pages

### Create services.html

Copy the structure from `about.html` and modify:
1. Update page hero title to "Our Services"
2. Add three large service cards linking to solar.html, borehole.html, irrigation.html
3. Include a process timeline section
4. Add FAQ accordion section

### Create portfolio.html

1. Use the structure from `about.html`
2. Add filter buttons at the top:
   ```html
   <div class="portfolio-filter">
     <button data-filter="all" class="active">All</button>
     <button data-filter="solar">Solar</button>
     <button data-filter="borehole">Borehole</button>
     <button data-filter="irrigation">Irrigation</button>
   </div>
   ```
3. Add portfolio grid with images from `assets/projects/`
4. Each card should have `data-category="solar"` attribute

### Create Service Detail Pages (solar.html, borehole.html, irrigation.html)

Template structure:
```html
<!-- Page Hero -->
<section class="page-hero">
  <h1>Solar Energy Solutions</h1>
  <p>Professional solar installations from 1kVA to 15kVA+</p>
</section>

<!-- Service Items -->
<section class="service-detail-content">
  <div class="service-items-grid">
    <div class="service-item">
      <div class="service-item-icon"><i class="ph ph-solar-panel"></i></div>
      <h3>Solar Power Systems</h3>
      <p>Description...</p>
      <ul>
        <li><i class="ph ph-check"></i> Feature 1</li>
        <li><i class="ph ph-check"></i> Feature 2</li>
      </ul>
    </div>
    <!-- Repeat for each sub-service -->
  </div>
</section>

<!-- Benefits Section -->
<section class="benefits-section">
  <h2>Why Choose Our Solar Solutions?</h2>
  <div class="benefits-grid">
    <div class="benefit-item">
      <i class="ph ph-lightning"></i>
      <div>
        <h4>Benefit Title</h4>
        <p>Description</p>
      </div>
    </div>
  </div>
</section>
```

---

## 🔧 Technical Stack & Dependencies

### Frontend Libraries (CDN)
- **Three.js** (r128) - Hero 3D animation
- **GSAP 3.12.2** - Advanced animations
- **Phosphor Icons** - Icon set
- **Google Fonts** - Bebas Neue, Montserrat, DM Sans

### PHP Requirements
- PHP 7.4 or higher
- `mail()` function enabled
- (Optional) PHPMailer for advanced email features

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile: iOS Safari 14+, Chrome Mobile 90+

---

## 📊 SEO Optimization Checklist

✅ **On-Page SEO (Already Implemented)**
- Unique title and meta description on every page
- Semantic HTML5 structure
- Open Graph and Twitter Card meta tags
- JSON-LD structured data (LocalBusiness schema)
- Clean, descriptive URLs

✅ **Technical SEO (Already Implemented)**
- Lazy loading for images
- Optimized loading performance
- Mobile-responsive design
- Accessible navigation
- Reduced motion support

⚠️ **To Do After Deployment**
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics
- [ ] Register on Google Business Profile
- [ ] Build backlinks from Zimbabwean directories
- [ ] Create blog content for keyword targeting

---

## 🐛 Troubleshooting

### Contact Form Not Working
1. Check PHP mail() is enabled: Create `test-mail.php`:
   ```php
   <?php
   if(mail('test@example.com', 'Test', 'Testing')) {
       echo 'Mail works!';
   } else {
       echo 'Mail failed!';
   }
   ?>
   ```
2. Verify `php/send_form.php` permissions are 644
3. Check spam folder for test emails
4. Consider using PHPMailer or SMTP

### Animations Not Working
1. Check browser console for JavaScript errors
2. Verify GSAP and Three.js CDN links are accessible
3. Clear browser cache
4. Disable browser extensions that block scripts

### Images Not Loading
1. Verify file paths are correct (case-sensitive on Linux)
2. Check image file permissions (644)
3. Use browser DevTools Network tab to see 404 errors
4. Ensure images are in the correct `assets/` folder

---

## 📈 Performance Optimization Tips

1. **Image Optimization**
   - Convert large JPGs to WebP format
   - Use TinyPNG or ImageOptim before upload
   - Recommended max size: 200KB per image

2. **Enable CloudFlare**
   - Free CDN and caching
   - Automatic image optimization
   - DDoS protection

3. **Minify CSS & JS (Optional)**
   - Use online tools: CSS Minifier, JavaScript Minifier
   - Replace original files with minified versions

4. **Database Caching (If using CMS later)**
   - Enable OpCache in PHP
   - Use Redis or Memcached

---

## 🔒 Security Best Practices

✅ **Already Implemented**
- Honeypot spam protection on forms
- Input sanitization and validation
- XSS protection via `strip_tags()`
- Email validation

⚠️ **Recommended**
- Keep PHP and hosting environment updated
- Use HTTPS (Let's Encrypt free SSL)
- Set up automatic backups
- Use strong passwords for cPanel/FTP

---

## 📞 Support & Maintenance

### For Customization Help
Contact: **Blaxium** (blaxium.com)

### Self-Maintenance Tasks
- **Weekly:** Check form submissions log
- **Monthly:** Update portfolio with new projects
- **Quarterly:** Review and update service descriptions
- **Yearly:** Refresh testimonials and stats

---

## 🎯 Next Steps (Recommended)

1. **Complete the remaining pages** (services.html, portfolio.html, solar.html, borehole.html, irrigation.html)
2. **Add blog section** for SEO content (create `blog/` folder)
3. **Integrate Google Analytics** for traffic tracking
4. **Set up email marketing** (Mailchimp/SendGrid)
5. **Create social media posting schedule**
6. **Add live chat widget** (Tawk.to free option)

---

## 📜 License & Credits

**Built by:** Blaxium (blaxium.com)  
**For:** Bluedrop Solar & Irrigation  
**License:** Proprietary - All rights reserved by Bluedrop Solar & Irrigation

**Technologies Used:**
- HTML5, CSS3, JavaScript (ES6+)
- Three.js, GSAP, Phosphor Icons
- PHP for form processing

---

## ✅ Launch Checklist

Before going live:
- [ ] Test all page links
- [ ] Test contact form submission
- [ ] Verify mobile responsiveness on real devices
- [ ] Check load time (should be < 3 seconds)
- [ ] Test on multiple browsers
- [ ] Spell-check all content
- [ ] Verify phone numbers and email addresses
- [ ] Test WhatsApp link
- [ ] Submit to Google Search Console
- [ ] Set up Google Analytics
- [ ] Create social media profiles
- [ ] Print business cards with new website URL

---

**Website URL:** https://bluedropsolar.com  
**Powered with ❤ by Blaxium (blaxium.com)**

# Bluedrop Solar & Irrigation

[![Live Website](https://img.shields.io/badge/Live-bluedropsolar.com-1A73E8?style=for-the-badge)](https://bluedropsolar.com)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](LICENSE)
[![Made in Zimbabwe](https://img.shields.io/badge/Made%20in-Zimbabwe-4CAF50?style=for-the-badge)](https://bluedropsolar.com)

Professional website for Bluedrop Solar & Irrigation, a leading provider of solar power systems, borehole drilling, and irrigation solutions across Zimbabwe.

**Live Website:** [https://bluedropsolar.com](https://bluedropsolar.com)

---

## Overview

Bluedrop Solar & Irrigation is a comprehensive platform showcasing sustainable energy and water management solutions for residential, commercial, and agricultural applications throughout Zimbabwe. The website features interactive calculators, detailed service information, a project portfolio, and integrated contact systems.

---

## Key Features

### Interactive Tools
- **Solar Calculator** - Real-time solar system sizing and cost estimation based on user's power consumption
- **Borehole Cost Estimator** - Comprehensive borehole project cost breakdown with PDF export and WhatsApp sharing
- Live calculations with itemized pricing for all components (survey, drilling, casing, pump, tank)
- Export quotes as professional PDF documents

### Service Pages
- **Solar Systems** - Grid-tied and off-grid solutions for homes, businesses, and industries
- **Borehole & Water Solutions** - Complete water infrastructure from drilling to distribution
- **Irrigation Systems** - Drip and flood irrigation for agriculture

### Portfolio Gallery
- Project showcase with filterable categories (Solar, Borehole, Irrigation)
- Before/after case studies
- Client testimonials

### Blog & Resources
- Technical articles on solar system sizing, borehole drilling, and irrigation best practices
- Educational content for customers

### Contact System
- Multi-channel contact (Phone, Email, WhatsApp)
- AJAX-powered contact form with spam protection
- Rate limiting (5 minutes cooldown per IP)
- Honeypot traps and keyword-based spam filtering

---

## Technology Stack

### Frontend
- **HTML5** - Semantic markup with ARIA accessibility attributes
- **CSS3** - Custom CSS with CSS Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript** - No framework dependencies, pure ES6+
- **AOS (Animate On Scroll)** - Scroll-triggered animations
- **Font Awesome 6.5** - Icon library
- **Google Fonts** - Inter, Montserrat, and JetBrains Mono typography

### Backend
- **PHP 8+** - Server-side form processing
- **Native PHP mail()** - Email delivery (CyberPanel optimized)

### PDF Generation
- **jsPDF** - Client-side PDF generation for borehole quotes

### Libraries & APIs
- No heavy frameworks - optimized for performance
- Progressive enhancement approach

---


---

## Screenshots

### Homepage
![Homepage](.github/screenshots/homepage.png)
*Modern hero section with call-to-action buttons and service highlights*

### Solar Calculator
![Solar Calculator](.github/screenshots/calculator.png)
*Interactive solar system sizing tool with real-time cost estimation*

### Portfolio
![Portfolio](.github/screenshots/portfolio.png)
*Filterable project gallery showcasing completed installations*

### Footer & Contact
![Footer](.github/screenshots/footer.png)
*Comprehensive footer with contact information and social links*

---

## Installation & Setup

### Requirements
- PHP 8.0 or higher
- Apache or Nginx web server
- CyberPanel (recommended for email functionality)
- Domain with SSL certificate

### Deployment Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/bguvava/bluedropsolar.com.git
   cd bluedropsolar.com
   ```

2. **Configure web server**
   - Point document root to the project directory
   - Ensure PHP is enabled
   - Enable mod_rewrite (Apache) or equivalent (Nginx)

3. **Email Configuration**
   - Create email accounts in CyberPanel:
     - `sales@bluedropsolar.com` (receives enquiries)
     - `noreply@bluedropsolar.com` (sender)
   - Verify SPF, DKIM, and DMARC DNS records are configured
   - Test email delivery: `php -r "mail('sales@bluedropsolar.com', 'Test', 'Test message');"`

4. **DNS Configuration**
   Required DNS records:
   ```
   A      @              158.220.103.133
   A      mail           158.220.103.133
   MX     @              10 mail.bluedropsolar.com
   TXT    @              "v=spf1 a mx ip4:158.220.103.133 -all"
   TXT    default._domainkey  [DKIM key from CyberPanel]
   TXT    _dmarc         "v=DMARC1; p=quarantine; rua=mailto:cedric@bluedropsolar.com"
   ```

5. **Test contact form**
   - Submit a test enquiry
   - Check `sales@bluedropsolar.com` inbox
   - Verify spam filter is working (try submitting spam keywords)

6. **Optional: Old domain redirect**
   - Upload `.htaccess-redirect-example` to old domain
   - Rename to `.htaccess`
   - Verify 301 redirect is working

---

## Contact Form Features

### Anti-Spam Protection
- **Rate Limiting** - 5-minute cooldown per IP address
- **Honeypot Fields** - Hidden fields to catch bots
- **Keyword Filtering** - Blocks messages with spam patterns:
  - SEO/marketing spam (rankings, traffic, backlinks)
  - Financial scams (lottery, prize, cash)
  - Urgency tactics (urgent, expires, deadline)
  - Phishing attempts (verify password, security alert)
  - Web development spam (unsolicited service offers)

### User Experience
- AJAX submission (no page reload)
- Real-time validation
- Loading spinner during submission
- Clear success/error messages
- Mobile-responsive design

---

## Performance Optimizations

- **No heavy frameworks** - Pure vanilla JavaScript for fast load times
- **Lazy loading** - Images load on scroll
- **Minified assets** - CSS and JS are production-ready
- **Font subsetting** - Only loads necessary font weights
- **Defer non-critical JS** - Improved First Contentful Paint
- **Reduced motion support** - Accessibility toggle for animations

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## SEO Features

- Semantic HTML5 structure
- Meta descriptions and Open Graph tags
- XML sitemap
- robots.txt configuration
- Structured data (JSON-LD)
- Canonical URLs
- Alt text for all images
- Clean URL structure

---

## Accessibility

- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Skip to main content link
- Reduced motion support
- Color contrast compliance (WCAG AA)
- Screen reader friendly

---

## Security Features

- HTTPS enforced
- Content Security Policy headers
- XSS protection via `htmlspecialchars()`
- CSRF protection (form validation)
- Rate limiting on submissions
- Spam filtering
- Secure email headers (SPF, DKIM, DMARC)

---

## Maintenance

### Regular Updates
- Monitor spam submissions and update filter patterns
- Review and update portfolio with new projects
- Add blog articles for SEO
- Check SSL certificate expiry
- Test contact form monthly

### Backup Strategy
- Daily automated backups via CyberPanel
- Version control with Git
- Database backups (if applicable)

---

## Support & Credits

**Development:** [Blaxium](https://blaxium.com)  
**Client:** Bluedrop Solar & Irrigation  
**Location:** Zimbabwe  
**Year:** 2026

---

## License

Proprietary - All rights reserved. This codebase is the property of Bluedrop Solar & Irrigation and Blaxium. Unauthorized copying, distribution, or use is prohibited.

---

## Contact

**Website:** [https://bluedropsolar.com](https://bluedropsolar.com)  
**Email:** sales@bluedropsolar.com  
**Phone:** +263 77 969 5961 | +263 715 204 072  
**WhatsApp:** [+263 77 969 5961](https://wa.me/263779695961)

**Social Media:**
- [Facebook](https://www.facebook.com/share/1AxCgVs722/)
- [Instagram](https://www.instagram.com/bluedropsolar_irrigation)
- [LinkedIn](https://linkedin.com/company/bluedropsolutions)

---
**Developed by bguvava (https://github.com/bguvava)**
**Powered with ❤️ by Blaxium ([blaxium.com](https://blaxium.com))**


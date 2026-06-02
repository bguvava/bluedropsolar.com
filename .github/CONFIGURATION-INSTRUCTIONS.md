# Bluedrop Website - Configuration & Fixes

## Summary of Changes Made

### 1. ✅ Borehole Calculator - Casing Limit Fixed
**Issue:** Casing was calculated for the full drilling depth  
**Fix:** Casing is now capped at 25 meters maximum, regardless of drilling depth

**Files Modified:**
- `assets/js/borehole-calculator.js` - Updated calculation logic
- `borehole.html` - Added user notice about 25m limit

**What Changed:**
- Calculator now uses `Math.min(state.depth, 25)` for casing calculation
- Results display shows actual casing depth (e.g., "25m" instead of "100m")
- WhatsApp message and PDF export reflect the correct casing depth
- Added informational note below the Casing Type section

---

### 2. 📧 Contact Form - Email Delivery Fixed  
**Issue:** Emails not being delivered to sales@bluedropsolar.com  
**Fix:** Improved headers and configuration for CyberPanel compatibility

**Files Modified:**
- `php/contact-form.php` - Updated with proper headers and domain email

**Files Created:**
- `php/contact-form-smtp.php` - Alternative SMTP version using PHPMailer

#### Option A: Using Updated contact-form.php (Current)
The main contact form has been updated with:
- ✅ Proper "From" email using your domain (`noreply@bluedropsolar.com`)
- ✅ Return-Path and envelope sender properly set
- ✅ Better headers for CyberPanel compatibility

**IMPORTANT STEPS TO COMPLETE:**

1. **Create Email Account in CyberPanel:**
   - Log in to CyberPanel
   - Go to **Email → Create Email**
   - Create: `noreply@bluedropsolar.com`
   - Set a strong password

2. **Verify Email Account Exists:**
   - Ensure `sales@bluedropsolar.com` exists in CyberPanel
   - Test sending an email to it manually

3. **Check DNS Records:**
   - Go to **CyberPanel → DNS → Manage DNS**
   - Ensure SPF record exists (should look like):
     ```
     v=spf1 a mx ip4:YOUR_SERVER_IP ~all
     ```
   - Ensure DKIM is enabled for your domain

4. **Test the Form:**
   - Submit a test message through your contact form
   - Check `/var/log/mail.log` for any errors if it still doesn't work

#### Option B: Using PHPMailer with SMTP (If Option A Fails)

If the basic `mail()` function still doesn't work, use the SMTP version:

1. **Install PHPMailer:**
   ```bash
   cd /home/bluedropsolar.com/public_html
   composer require phpmailer/phpmailer
   ```

2. **Update Credentials:**
   - Open `php/contact-form-smtp.php`
   - Replace `YOUR_EMAIL_PASSWORD_HERE` with the password for `noreply@bluedropsolar.com`
   - Update the SMTP host if needed (usually `mail.bluedropsolar.com` or `localhost`)

3. **Activate the SMTP Version:**
   ```bash
   # Backup the current version
   mv php/contact-form.php php/contact-form-backup.php
   
   # Use the SMTP version
   cp php/contact-form-smtp.php php/contact-form.php
   ```

#### Troubleshooting Email Issues

If emails still don't arrive:

```bash
# Check mail logs
sudo tail -f /var/log/mail.log

# Test sending email from command line
echo "Test" | mail -s "Test Subject" sales@bluedropsolar.com

# Check if email exists in queue
mailq

# Verify postfix is running
sudo systemctl status postfix
```

---

### 3. 🔀 Website Redirect - Old to New Domain
**Requirement:** Redirect bluedropsolutions.co.zw → bluedropsolar.com  

**Files Created:**
- `.htaccess-redirect-example` - Apache server-side redirect (RECOMMENDED)
- `redirect-page.html` - HTML-based redirect with fallback
- `redirect-index.php` - PHP redirect script

#### Choose Your Method:

#### **Method 1: .htaccess Redirect (RECOMMENDED - Best for SEO)**

This is the fastest and most SEO-friendly method.

**Steps:**
1. Access your old website's hosting (bluedropsolutions.co.zw)
2. Navigate to the root directory (usually `public_html/` or `www/`)
3. Create a file named `.htaccess` (or edit existing one)
4. Copy the content from `.htaccess-redirect-example` into it
5. Save the file

**Advantages:**
- ✅ Server-level redirect (fastest)
- ✅ Proper 301 redirect (best for SEO)
- ✅ Preserves URL paths (e.g., `/about.html` → `bluedropsolar.com/about.html`)
- ✅ Search engines transfer page authority

#### **Method 2: PHP Redirect**

If you can't use .htaccess or need more control:

**Steps:**
1. Access your old website (bluedropsolutions.co.zw)
2. Backup the current `index.php` (or `index.html`)
3. Replace it with the content from `redirect-index.php`
4. Rename it to `index.php`

**Advantages:**
- ✅ Works on all servers
- ✅ Preserves URL paths
- ✅ Proper 301 redirect headers

#### **Method 3: HTML Redirect Page**

Simplest method but not ideal for SEO:

**Steps:**
1. Replace `index.html` with content from `redirect-page.html`
2. Upload to your old website

**Note:** This uses meta refresh and JavaScript, which is not as SEO-friendly as the other methods.

---

## Testing Checklist

### ✅ Borehole Calculator
- [ ] Select drilling depth > 25m (e.g., 100m)
- [ ] Check that casing shows "25m" not "100m"
- [ ] Verify price calculation uses 25m only
- [ ] Test PDF export shows correct casing depth
- [ ] Test WhatsApp message includes "(25m)" for casing

### ✅ Contact Form
- [ ] Submit a test message through the contact form
- [ ] Check `sales@bluedropsolar.com` inbox for the email
- [ ] Verify email formatting looks correct
- [ ] Test "Reply" button - should reply to customer's email
- [ ] If no email arrives, check mail logs (see troubleshooting above)

### ✅ Website Redirect
- [ ] Visit `http://bluedropsolutions.co.zw` - should redirect
- [ ] Visit `https://bluedropsolutions.co.zw` - should redirect
- [ ] Visit `http://www.bluedropsolutions.co.zw` - should redirect
- [ ] Visit a specific page like `bluedropsolutions.co.zw/about.html` - should redirect to `bluedropsolar.com/about.html`
- [ ] Check redirect status code is 301 (use browser dev tools → Network tab)

---

## Quick Commands for CyberPanel

```bash
# Restart mail service
sudo systemctl restart postfix

# Check mail logs
sudo tail -f /var/log/mail.log

# Test sending email
echo "Test from CyberPanel" | mail -s "Test" sales@bluedropsolar.com

# Check mail queue
mailq

# Clear mail queue (if needed)
sudo postsuper -d ALL

# Verify DNS records
dig bluedropsolar.com MX
dig bluedropsolar.com TXT
```

---

## Support & Contacts

**Developer:** Blaxium (https://blaxium.com)  
**Email Issues:** Check CyberPanel mail logs or contact hosting support  
**Domain Issues:** Contact your domain registrar

---

## Notes

- All prices in the calculator are in USD
- Casing limit of 25m is now permanent in the calculator
- Email deliverability depends on proper DNS configuration (SPF, DKIM, DMARC)
- For redirect: 301 status is critical for SEO - verify with browser dev tools

---

*Last Updated: 2026-06-01*

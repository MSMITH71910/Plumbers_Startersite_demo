# Smith Plumbing & Heating — Starter Site Demo

A professional, fully responsive **5-page plumber's website** built with HTML, CSS, and vanilla JavaScript. Designed as a demo/starter template using the fictional brand **Smith Plumbing & Heating Co.** based in Columbus, OH.

> ⚠️ All business details, phone numbers, addresses, and credentials are **fictional and for demo purposes only.**

---

## Live Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Hero, services overview, testimonials, emergency CTA |
| Services | `services.html` | Detailed services with photos, pricing, and quote form |
| About Us | `about.html` | Company story, crew photos, certifications |
| Contact | `contact.html` | Lead form with owner text alert, Google review request |
| Emergency | `emergency.html` | 24/7 emergency booking form with safety tips |

---

## Features

### 🤖 24/7 Emergency Booking Chatbot
- Floating chat widget on every page
- Rule-based AI responses for 20+ plumbing topics
- Quick-reply buttons for common questions
- Handles emergencies, pricing, booking, service areas, hours
- Auto-opens with a greeting after 3 seconds

### 📋 Auto Quote Follow-Up Sequences
- After submitting the quote form on the Services page, a modal displays the automated 4-step follow-up timeline:
  1. Confirmation text sent immediately
  2. Plumber calls with quote within 30 minutes
  3. Appointment reminder sent 24 hours before service
  4. Post-job satisfaction check-in

### ⭐ Google Review Requests Post-Job
- Prominent review CTA card on the Contact page
- Two-step modal flow: review request → thank you message
- Simulates a real post-job review solicitation workflow

### 📱 Lead Form → Owner Text Alert
- Contact page lead form submission triggers a modal showing the simulated SMS text sent to the owner (Mike Smith)
- Displays the exact message content and the customer's follow-up sequence

---

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, flexbox, grid, animations (no framework)
- **Vanilla JavaScript** — Chatbot, form handling, modals, scroll effects
- **Font Awesome 6** — Icons (CDN)
- **Google Fonts** — Inter typeface (CDN)
- **Unsplash** — Free-use photography (no API key required)

---

## Fake Demo Credentials

| Field | Value |
|---|---|
| Company | Smith Plumbing & Heating Co. |
| Owner | Mike Smith |
| Phone | (555) 247-3748 |
| Email | mike@smithplumbing.com |
| Address | 4821 Riverside Drive, Columbus, OH 43215 |
| License | OH-PLB-78901 |
| Founded | 1987 |
| BBB Rating | A+ |

### Demo Team
- **Mike Smith** — Owner & Master Plumber (37 years)
- **Jake Smith** — Lead Plumber, Tankless Specialist (15 years)
- **Carlos Rivera** — Senior Plumber, Sewer Specialist (12 years)
- **Tom Bradley** — Licensed Plumber, Drain Expert (8 years)
- **Sarah Johnson** — Office Manager & Dispatch (10 years)

---

## Getting Started

No build step required — pure static HTML.

```bash
# Clone the repo
git clone https://github.com/MSMITH71910/Plumbers_Startersite_demo.git

# Open in browser
open index.html
# or drag index.html into any browser
```

To deploy, upload all files to any static hosting service:
- **GitHub Pages** — Enable in repo Settings → Pages → main branch
- **Netlify** — Drag and drop the folder
- **Vercel** — Import the repo

---

## Project Structure

```
/
├── index.html          # Home page
├── services.html       # Services & pricing
├── about.html          # About us & crew
├── contact.html        # Contact & lead form
├── emergency.html      # 24/7 emergency booking
├── css/
│   └── style.css       # All styles (~2000 lines)
└── js/
    └── main.js         # Chatbot, forms, modals, animations
```

---

## Customization

To adapt this template for a real plumbing business:

1. **Replace all fake credentials** — Update phone, address, email, license number throughout all HTML files
2. **Swap team photos** — Replace Unsplash URLs with real staff photos
3. **Update services & pricing** — Edit service cards in `services.html` and `index.html`
4. **Connect forms** — Wire up forms to a backend (Formspree, EmailJS, Netlify Forms, etc.)
5. **Enable real SMS** — Integrate Twilio or similar for actual owner text alerts
6. **Add real Google review link** — Replace the review button `href` with your Google Business review URL
7. **Update chatbot responses** — Edit the `botResponses` object in `js/main.js`

---

## License

This project is released as a **demo starter template**. Free to use, modify, and deploy for real businesses. No attribution required.

---

*Built with ❤️ for Smith Plumbing & Heating Co. — Columbus, OH*

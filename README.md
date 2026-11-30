# J&D General Trading Company — Website

A modern, responsive marketing website for **J&D General Trading Company**, built with React and Vite.

The website uses local content and runs without a backend. Content is managed in `src/data/` and can be updated directly.

## Features

- Responsive home, about, services, insights, and contact pages
- Import & export, wholesale distribution, procurement, logistics, commodity trading, and construction material service sections
- Trading-focused imagery, logo, and service icons
- Recent projects section with completed work for DPOC and Juba International Airport
- Local article/blog system with categories and related posts
- Contact form that opens the visitor's email app addressed to `info@jandgeneraltrading.com`
- No backend or database required

## Tech Stack

- React 18
- React Router 6
- Vite 5
- Plain CSS

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
jandd-general-trading/
├── public/
│   ├── logo.png
│   ├── favicon.ico
│   └── images/
│       ├── hero/
│       ├── authors/
│       ├── blog/
│       └── icons/
├── src/
│   ├── components/
│   ├── data/
│   │   ├── services.js
│   │   ├── blogPosts.js
│   ├── pages/
│   ├── router/
│   └── utils/
├── index.html
└── vite.config.js
```

## Editing Content

| What | File |
| --- | --- |
| Services | `src/data/services.js` |
| Articles / insights | `src/data/blogPosts.js` |
| Recent projects | `src/data/projects.js` |
| Home page copy | `src/pages/Home/Home.jsx` |
| About page copy | `src/pages/About/About.jsx` |
| Contact details | `src/pages/Contact/Contact.jsx`, `src/components/Footer/Footer.jsx` |
| Site title & meta description | `index.html` |

## Contact Details

The site currently uses these values:

- **Email:** info@jandgeneraltrading.com
- **Phone:** +211929666637
- **Address:** Juba, South Sudan (city-level placeholder)
- **Statistics:** placeholder figures (10+ years, 500+ deliveries, 200+ clients)

## Setting Up info@jandgeneraltrading.com

The email address and phone number are wired into the site, but the domain and mailbox still need to be set up with a registrar and email provider. `jandgeneraltrading.com` was unregistered at the time of this check, so it should be purchased before launch.

1. **Register the domain** `jandgeneraltrading.com` with a registrar such as Namecheap, Cloudflare, or GoDaddy.
2. **Choose an email provider:**
   - **Zoho Mail** — has a free plan for custom domains
   - **Google Workspace** — paid, familiar Gmail interface
   - **Microsoft 365** — paid, Outlook interface
3. **Add the provider's DNS records** at the registrar. For Zoho Mail, the common records are:
   - MX: `mx.zoho.com` (priority 10)
   - MX: `mx2.zoho.com` (priority 20)
   - MX: `mx3.zoho.com` (priority 50)
   - TXT (SPF): `v=spf1 include:zoho.com ~all`
   - TXT (DKIM): the value provided in the Zoho admin console
4. **Create the mailbox** `info@jandgeneraltrading.com` in the provider's admin console.
5. **Test** by sending and receiving a message from another account.

> Email hosting and DNS changes cannot be completed from this codebase alone; they require access to the domain registrar and email provider account.

## Deployment

The site is a static Vite build and can be deployed to Render, Vercel, Netlify, or any static host.

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- The preview host allowlist in `vite.config.js` currently contains `jandd-general-trading.onrender.com`. Update it if you deploy under a different hostname.

## Image Credits

Photography was sourced from openly licensed collections (CC0 / public domain) via Openverse, Wikimedia Commons, StockSnap, and Flickr. Replace any image with the client's own photography before launch if preferred.

## License

© 2026 J&D General Trading Company. All rights reserved.

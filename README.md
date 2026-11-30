# J&D General Trading Company — Website

A modern, responsive marketing website for **J&D General Trading Company**, built with React and Vite.

The website uses local content and runs without a backend. Content is managed in `src/data/` and can be updated directly.

## Features

- Responsive home, about, services, team, insights, and contact pages
- Import & export, wholesale distribution, procurement, logistics, commodity trading, and construction material service sections
- Trading-focused imagery, logo, and service icons
- Recent projects section with completed work for DPOC and Juba International Airport
- Local article/blog system with categories and related posts
- Contact form that opens the visitor's email app addressed to `info@janddgeneral.com`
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
│       ├── team/
│       ├── blog/
│       └── icons/
├── src/
│   ├── components/
│   ├── data/
│   │   ├── services.js
│   │   ├── team.js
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
| Team members | `src/data/team.js` |
| Articles / insights | `src/data/blogPosts.js` |
| Recent projects | `src/data/projects.js` |
| Home page copy | `src/pages/Home/Home.jsx` |
| About page copy | `src/pages/About/About.jsx` |
| Contact details | `src/pages/Contact/Contact.jsx`, `src/components/Footer/Footer.jsx` |
| Site title & meta description | `index.html` |

## Contact Details and Placeholders

The site currently uses these values:

- **Email:** info@janddgeneral.com
- **Phone:** +211 XXX XXX XXX (placeholder)
- **Address:** Juba, South Sudan (city-level placeholder)
- **Team names and photos:** placeholder profiles with initials avatars
- **Statistics:** placeholder figures (10+ years, 500+ deliveries, 200+ clients)

Replace the phone number, address, team profiles, social links, and statistics with the client's real details before launch.

## Setting Up info@janddgeneral.com

The email address is wired into the site, but an actual mailbox must be created with a domain registrar and email provider. `janddgeneral.com` was unregistered when this project was built, so it needs to be purchased first.

1. **Register the domain** `janddgeneral.com` with a registrar such as Namecheap, Cloudflare, or GoDaddy.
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
4. **Create the mailbox** `info@janddgeneral.com` in the provider's admin console.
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

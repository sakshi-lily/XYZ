# ScaleQwik Website

A multi-page static website built with **HTML5, CSS3, and Vanilla JavaScript** featuring independent pages for every ScaleQwik service and contact experience, shared light/dark theming, responsive navigation dropdowns, and a 13-language localization switcher (including Arabic RTL).

## Running Locally

Open `index.html` directly in any modern web browser. No build step, package manager, or server is required.

## Pages

| # | Page | File |
|---|------|------|
| 1 | Home | `index.html` |
| 2 | Influencer Marketing | `influencer-marketing.html` |
| — | Performance Marketing | `performance-marketing.html` |
| — | PR Services | `pr-services.html` |
| — | Payroll Services | `payroll-services.html` |
| — | HR Services | `hr-services.html` |
| 5 | Global Accounting & Advisory | `global-accounting.html` |
| 6 | E-Commerce | `ecommerce.html` |
| 7 | Customer Services | `customer-services.html` |
| 8 | Creator Network | `creator-network.html` |
| — | Brands Contact Us | `brands-contact.html` |

*(Note: `brands-contact.html` is included so every **Brands Contact Us** link in the shared Contact dropdown works locally with zero broken links.)*

## Folder Structure

```text
ScaleQwik/
│
├── index.html
├── influencer-marketing.html
├── global-accounting.html
├── ecommerce.html
├── customer-services.html
├── creator-network.html
├── brands-contact.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── i18n.css
│   │   └── <page-specific stylesheets>
│   ├── js/
│   │   ├── main.js
│   │   ├── i18n-dict.js
│   │   ├── i18n-dict-ext.js
│   │   ├── i18n.js
│   │   └── <page-specific scripts>
│   └── images/
│       ├── creators/   (10 creator profile images)
│       └── media/      (video fallback posters)
│
└── README.md
```

## Key Features

- Independent HTML file per page with shared header, Services dropdown, Contact dropdown, theme toggle, language selector, and footer.
- Original Home Page design preserved with all 6 embedded reel videos.
- Light / dark mode persisted via `localStorage` (`sq-theme`).
- 13-language switcher with Arabic RTL support persisted via `localStorage` (`sq-lang`).
- Interactive elements per page: creator category filters, vertical livestream player, gaming highlight reel, accounting ERP switcher & diagnostic check, Amazon before/after slider, support ticket filter & channel tabs, and live Creator Passport registration form with validation.
- Contact details and WhatsApp number can be configured in `assets/js/main.js` under `SCALEQWIK_CONTACT`.
- Form submission endpoints can be configured in `assets/js/creator-contact.js` and `assets/js/brands-contact.js`.

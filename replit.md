# Nikitha Nallure Portfolio Website

## Overview
A multi-page interactive portfolio website with blue/gray color scheme, built with vanilla HTML, CSS, and JavaScript. Designed for GitHub Pages deployment.

## Structure
- `index.html` - Home page: hero with headshot, about me, personal interests, interactive travel map
- `experience.html` - Work experience timeline (12 roles, incl. ePATHUSA Data Analyst + Accounting Associate grouped) with show more/less, leadership section
- `projects.html` - 4 featured projects with icons + GitHub CTA
- `skills.html` - Technical skills (6 categories), awards (3 awards with bold titles), certifications (blue icons)
- `coursework.html` - Education page: degrees section at top + coursework organized by subject categories, color-coded by school (dark navy=Columbia, light blue=Iowa, medium blue=Waukee)
- `contact.html` - Contact form (FormSubmit.co) + contact methods
- `styles.css` - Shared CSS with responsive design
- `script.js` - Shared JS: nav toggle, scroll animations, counter animation, experience toggle
- `map.js` - Leaflet.js interactive travel map with 60+ pins
- `server.py` - Python HTTP server for local preview
- `images/headshot.png` - Profile photo

## Key Features
- Multi-page navigation with active state indicators (tab labeled "Education" links to coursework.html)
- Animated counters on hero section (12 Experiences, 4 Projects, 3.9 GPA)
- Interactive Leaflet.js map with all-blue travel pins (hover tooltips show place names)
- Show more/less experience toggle
- Scroll-triggered fade-up animations
- Contact form via FormSubmit.co (sends to niki.nallure@gmail.com)
- Responsive design for mobile/tablet/desktop
- Clean blue/gray color palette
- Education formatting: degree name in bold blue, major in italic gray
- Awards: bold title, org in secondary text, year in blue accent
- ePATHUSA: two roles formatted like other experiences in a grouped block (no top header)

## External Dependencies (CDN)
- Font Awesome 6.5.1 (icons)
- Inter font (Google Fonts, loaded via CSS)
- Leaflet.js 1.9.4 (map)
- CartoDB tiles (map background)
- FormSubmit.co (contact form backend)

## Deployment
Ready for GitHub Pages: all static files, no build step needed.

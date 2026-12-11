# Adebayo Oluwafemi — Portfolio

A responsive portfolio built with HTML, CSS and vanilla JavaScript, with GSAP + ScrollTrigger used as progressive animation enhancements. The 3D orb/model-viewer dependency has been removed.

## Run locally

Open `index.html` in a browser, or serve this folder with VS Code Live Server / any static web server. Internet access is needed for the Google Fonts/CDN scripts and EmailJS.

## Included interactions

- Responsive navigation with Escape/outside-click closing
- GSAP hero entrance and scroll-triggered section reveals
- Project category filters
- Reading progress indicator and back-to-top control
- Animated skill bars and count-up stats
- EmailJS contact form with a hidden spam-trap field
- Reduced-motion support and touch-friendly controls

## Before deployment

1. Test the EmailJS service, template variables (`name`, `email`, `title`/`subject`, `message`) and allowed-domain settings in the EmailJS dashboard.
2. Replace any portfolio metrics that are not accurate.
3. Replace project GitHub/profile links with the exact repository or live-demo URLs for each project; the current links are kept as supplied and are not assumed to be project-specific.
4. Test on real iOS Safari, especially 375px-wide devices, and run Lighthouse after deployment.

GSAP is loaded from jsDelivr. If the CDN is unavailable, the page remains usable with CSS fallbacks.
# my-portfolio

# Motion Blur — Portfolio Website

A modern, lightweight portfolio for **Motion Blur** — movement direction, styling, casting, and dance choreography services.

**Live site:** Deploy via GitHub Pages (see below)

## What's included

- Single-page responsive website (HTML/CSS/JS — no build step)
- 25 portfolio projects extracted from the original PDF
- Team section (Gaurav Singh / Rocklee, Rahul Ahirwar / Blue, Zoobiiiiiie)
- Contact info, Instagram links, YouTube embed for Hai Junoon
- Image lightbox with keyboard navigation
- Category filters (TVC Ads, Music Videos, Movie Songs, Live Concerts, Corporate)

## Local preview

Open `index.html` in a browser, or run a simple server:

```bash
python3 -m http.server 8080
# Visit http://localhost:8080
```

## Free hosting — GitHub Pages (recommended)

The repo includes a GitHub Actions workflow for automatic deployment. One-time setup:

```bash
# 1. Log in to GitHub (one time)
gh auth login

# 2. Create repo and push — site goes live automatically
gh repo create motion-blur-portfolio --public --source=. --push

# 3. Enable Pages (GitHub Actions mode)
gh api repos/{owner}/motion-blur-portfolio/pages -X POST \
  -f build_type=workflow
```

Your site will be at: `https://YOUR_USERNAME.github.io/motion-blur-portfolio/`

**Fastest alternative:** Drag the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop) — instant free URL, no account needed for trial.

## Alternative free hosts

- **Netlify:** Drag & drop the project folder at [netlify.com/drop](https://app.netlify.com/drop)
- **Cloudflare Pages:** Connect your GitHub repo at [pages.cloudflare.com](https://pages.cloudflare.com)

## Contact

- Email: motionblur369@gmail.com
- Phone: +91 7470696562

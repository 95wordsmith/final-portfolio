# Changelog

## 2.0.0 (12 Dec 2026), branch `redesign/lifecycle-2026`

Full rebuild. Local branch only: nothing pushed, nothing deployed, `main` untouched.

### Why

The old site described a full-stack freelancer in early 2024. It had no mention of AI work, listed a role that is not on the current resume, and carried one project behind a modal. The new site presents an AI engineer who works across the model lifecycle, with the full-stack and project-management background as support.

### Stack

Kept: Next.js (App Router), React 18, TypeScript.

Changed, with reasons:

| Change | Reason |
| --- | --- |
| Next.js 14.1.3 to 14.2.35 | 14.1.3 has published security advisories. 14.2.35 is the last 14.x patch, so no migration was needed. Moving to 15 or 16 is a separate, optional step. |
| Removed Tailwind, shadcn/ui, Radix, class-variance-authority, tailwind-merge, tailwindcss-animate | The design system is a small set of tokens and about 20 components. Plain CSS with custom properties does this in one 14 KB file and makes the tokens the only source of style. |
| Removed framer-motion, embla-carousel | The design calls for almost no motion. Entrance animations, the autoplay skills carousel, the custom cursor and the scroll progress bar are gone. |
| Removed EmailJS, react-hook-form, zod, the contact form | Replaced by a mailto link. This also removes the EmailJS service ID, template ID and public key that were hard-coded in `components/contact.tsx`. |
| Removed lucide-react | No icons are used. |
| Inter from Google Fonts to self-hosted IBM Plex Sans and Mono | Per the design system. Files are in `app/fonts` with the OFL licence. No third-party font requests. |

Runtime dependencies went from 19 to 3. First-load JavaScript is 87 to 101 KB.

### Content corrected (old value, new value)

| Item | Old | New |
| --- | --- | --- |
| Positioning | "Full-Stack Software Engineer And Project Manager" | AI engineer across training data, evaluation and RL environments |
| Current role | Not present | AI Engineer Team Lead, Turing, Sep 2024 to Present |
| Scratchcode Academy | "03/19-01/21: FT, 01/21-PRESENT" | Senior Software Engineer, Mar 2019 to Sep 2024 |
| "M.I.S Officer, Ghana Free Zones Authority (01/21-PRESENT)" | Shown as a current job | Removed. Not on the resume or in the brief. See question C1. |
| Decentpak dates | 08/18-03/19 | Aug 2018 to Mar 2019 (unchanged) |
| Years of experience | "over 7 years", "7+" | 8 years (Aug 2018 to Dec 2026) |
| "10+ software projects" | Stat in hero | Removed until confirmed. See question C4. |
| PMP date | "(26/22)" (typo) | 2022 |
| B.A. History, KNUST | Listed | Removed. Not on the resume. See question C6. |
| "Freelance Available", services grid (ERP, database design, QA, training) | Six service cards | Removed. The site now targets employment, not freelance services. |
| "Clients and Affiliations" logo row (PMI, GFZA, ScratchCode, DecentPak) | Logos presented under "Best customers" | Removed. PMI is a certifying body, not a client, and the logos are third-party marks. |
| Phone number and street address | Shown in Contact | Removed from the public site. |
| Twitter/X and Instagram links | Hero and footer | Removed. See question D4. |
| LinkedIn URL | Old long-form URL | `linkedin.com/in/anthonyattakonadu` |
| Copyright | "© 2024" hard-coded | Generated at build time, with a "Last updated" date |
| Page title and description | "My Personal Portfolio Website" | Specific title, description, canonical URLs, Open Graph, Twitter card, JSON-LD Person, sitemap, robots |
| README | create-next-app boilerplate | Project README |

### Retired project

The ERP project (Iskus) is the retired demo (confirmed by Anthony, 12 Dec 2026).

- Removed: the "Click to Visit" button, the guest username and password printed in the modal, and the login URL with credentials in the query string.
- Kept and expanded: full case study at `/work/erp-solar-company` (context, what I built, architecture, outcome, lessons).
- Proof without a live link: dashboard screenshot, a 75-second screen recording (the old 5.5 MB GIF re-encoded to a 0.6 MB MP4, loaded only on play), a request-path diagram, and the public GitHub repository link.
- Status note: "Live demo retired".

### Assets

- `profileImg.png` (8.2 MB) removed. No photo is used yet. See question D7.
- 28 unused technology and client logos removed.
- Added `public/og.png` (1200 x 630) and `public/resume/Anthony-Atta-Konadu-Resume.pdf`.

### Link audit (12 Dec 2026)

Old site and profiles:

| Link | Result | Action |
| --- | --- | --- |
| `iskusadmin.vercel.app/auth/login?...` | Page loads (HTTP 200) but project is retired | Removed |
| `github.com/95wordsmith/erp-app-iskus` | 200 | Kept. Note: the repository's "homepage" field on GitHub still points at the retired demo with the guest password in the URL. Clear it. |
| `github.com/95wordsmith` | 200 | Kept |
| LinkedIn, old long URL and new short URL | 999 (LinkedIn blocks automated checks) | Short URL used. Check by hand. |
| `twitter.com/_Mike_Anthonyy` | 200, redirects to x.com | Removed (personal) |
| `instagram.com/neezy_anyak` | 200 | Removed (personal) |
| `pmi.org` | 403 to automated checks, live in a browser | Removed with the logo row |
| `gfza.gov.gh`, `lms.scratchcode.org`, `decentpak.com` | 200 | Removed with the logo row |
| Firebase Storage resume link (commented out in `navbar.tsx`) | Not checked: URL contains an access token | Removed. Resume is now served from `public/resume/`. |
| `anthonyattakay.dev` (GitHub profile "website" field) | Does not resolve | Not used. Update the GitHub profile. See question D6. |
| `anthony-portfolio-nu.vercel.app` | 200 | Used as the default site URL |

New site: 12 pages and 4 assets return 200; 16 internal links checked, none broken; 3 distinct external links (GitHub profile, ERP repository, LinkedIn) plus one mailto.

### Verification

- `npm run build`: 18 static pages, no errors. `npm run lint`: clean. `tsc --noEmit`: clean.
- Lighthouse (mobile, local production build): home 97 / 100 / 100 / 100 (performance / accessibility / best practices / SEO), CLS 0.003. ERP case study 100 / 100 / 100 / 100.
- Contrast: all pairs pass AA in both themes (table in `DESIGN_SYSTEM.md`).
- Screenshots: desktop and mobile, light and dark, in `output/04_portfolio/screenshots/`.

### Secrets found (not copied anywhere)

- EmailJS service ID, template ID and public key in the old `components/contact.tsx`. EmailJS public keys are meant to be shipped to browsers, but anyone can use them to send mail through the account. They remain in the git history of `main`. Rotate the key in the EmailJS dashboard or delete the service.
- Demo guest password in the old `components/projectModal.tsx` and in the GitHub repository's homepage URL. Low risk for a retired demo; change it if the account still exists.
- A Firebase Storage download token in a commented-out line of the old `navbar.tsx`.

### Open items

Listed in `output/05_questions_for_anthony.md`: confirm the retired project, approve the technical notes (they show "Draft, under review" and are excluded from search indexing until `NOTES_ARE_DRAFTS` is set to false), supply a photo if wanted, confirm the production URL.

## 13 Dec 2026: photo, icons, motion, employer-neutral copy

Asked for by Anthony after reviewing the first version.

- **Photo restored.** The original portrait is back, in the home hero and on About. I had removed it in the first pass (it was an 8 MB PNG and I chose a text-only hero); that should have been Anthony's call. It is now a 50 KB WebP with reserved dimensions.
- **Icons added.** A small inline SVG set (`components/icons.tsx`): arrows, mail, LinkedIn, GitHub, download, print, sun and moon, and one per lifecycle stage.
- **Motion and interactivity added.** Staggered hero load, scroll reveal, hover states on case-study rows, lifecycle stages, nav and links, a pulsing availability dot, an animated theme toggle, and a reading-progress bar on long pages. All off under reduced motion. Rules are in `DESIGN_SYSTEM.md`.
- **Employer-neutral positioning.** The hero, About page, page metadata and structured data no longer name Turing. They describe the work and who uses it (frontier AI labs). Turing appears only in the Experience section and the resume's Experience.
- **Side builds removed.** The "Side builds" list (local coding agent, RL environment platform, Calendar agent) is gone from the home page because none is deployed. The ERP case study stays.
- **Resume page.** The Projects section is gone, matching the PDF.
- **Three roles up front.** The hero now reads "Software engineer, AI engineer and project manager", and a new first section, "What I do", gives each role its own column with proof and a link. About, the contact line, the page title, description and structured data say the same. Sections are renumbered 01 to 07.
- **Agent loop animation.** A looping figure under the roles shows one agent step (reason, act, observe, verify) with a trace that fills in as a dot moves along the track. CSS only, pauses on hover, static under reduced motion.

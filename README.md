# Delhi Institute of Chemistry — Website

Approved direction: **Concept 03 — The Ledger**. Static HTML + CSS + vanilla JavaScript.
Four pages. No build step, no framework, no paid dependency. Original prototype is preserved in `_original-backup/`.

## Files

| Path | Role |
|---|---|
| `index.html` | Home — identity, programmes, method, numbers, admissions CTA. |
| `about.html` | Introduction, vision/mission, philosophy, achievements, programmes & admissions, programme support. |
| `publications.html` | Featured book, responsive book collection, author introduction. |
| `contact.html` | Centre details, map link, admission enquiry form. |
| `css/style.css` | Navy/paper/gold token system, ruled layout, responsive rules, reduced-motion. |
| `js/content.js` | **Single source of truth** for all copy, links, programme options and image slots. |
| `js/components.js` | Reusable header, footer, media slot, button, section head and page renderers. |
| `js/main.js` | Mount, mobile nav, course handoff, form validation. |
| `assets/logo.png` | Supplied logo, white background removed — used in header and footer. |
| `assets/logo-mark.png`, `favicon.png` | Cropped emblem and browser favicon. |
| `assets/about-portrait.jpg` | Supplied About-page portrait, resized to 720px wide (~71 KB). |
| `assets/about-classroom.jpg` | Supplied classroom photo for the About introduction, resized to 1000px wide (~69 KB). |
| `assets/home-intro-team.jpg` | Supplied team photo for the Home introduction, resized to 900px wide (~75 KB). |
| `assets/home-hero-team.jpg` | Supplied group photo for the Home hero, resized to 1000px wide (~95 KB). |
| `assets/achievement-bits.jpg`, `assets/achievement-neet.jpg` | Supplied student-achievement photos for the Home section. |
| `assets/program-admissions.jpg`, `assets/program-three-month.jpg` | Supplied posters for the About "Programmes & admissions" cards. |
| `assets/support-syllabus.webp`, `support-doubt.jpg`, `support-revision.jpg`, `support-books.jpg` | Supplied images for the four About programme-support cards. |
| `assets/course-school.jpg`, `course-jee-neet.png`, `course-classes-11-12.jpg`, `course-intensive.webp` | Supplied icons for the four Home course rows. |
| `assets/book-ncert-tract.jpg`, `book-37-years.jpg`, `book-9th-foundation.jpg`, `book-10th-foundation.jpg` | Supplied book covers for the Publications page, resized to 700px wide. |
| `assets/contact-map-satellite.jpg` | Satellite map view behind the overlaid Google Maps link on the Contact page. |
| `robots.txt` | Crawler directive. |

## Content status

Populated from client-supplied information: institute name and tagline, subjects and boards, four programmes, batch options, the intensive syllabus cycle, admission months, faculty strength by subject, board-score range, teaching philosophy and both Gurugram centres, plus phone numbers.

Email (`classeschemistry57@gmail.com`) and the Google Maps link are live in the config, with `mailto:`/`target="_blank"` links in the contact page and footer. The contact map shows a live satellite view with the "Open in Google Maps" button layered over it; set `contact.map.imageSrc` to a local image file to swap in a static map instead.

The Home **Student Achievements** section holds the two supplied photos (BITS selections and NEET selections), followed by a **Student Testimonials** section carrying three genuine reviews copied from the verified Google Maps listing (Chemistry institute of Delhi, Place ID `ChIJh_DgDZYjDTkRo0g8EYyzjL8`). Each card shows the real reviewer name, 5-star rating, relative date as displayed by Google and exact review text. These are static snapshots in `js/content.js` → `home.reviews.items`, not a live Places API feed. The "Read All Google Reviews" button opens the verified listing; "Write a Review" opens the write-review URL.

The new **Publications** page is driven by `js/content.js` → `publications.books`. Add an object to that array to publish another title without touching layout code. Covers are the four client-supplied images; publisher and purchase links remain bracketed/empty until the client supplies them. The About the Author section now carries the client-approved biography of V. K. Sharma and his supplied portrait, with a subtle one-time entrance animation.

Social links were removed at the client's request. The About faculty section was replaced with "Programmes & admissions" using the two supplied posters. No names or publication details have been invented, and achievement captions carry no year.

## Replace a placeholder

1. Open `js/content.js` and edit the bracketed token.
2. For an image slot, set `src` to the real file path (e.g. `assets/classroom.jpg`). The labelled dashed frame is replaced by a lazy-loaded `<img>` with the configured `alt`.
3. To change the map destination, edit `contact.map.href` in `js/content.js`. To swap it for a full embed, replace the `.map-frame` anchor in `js/components.js`.
4. Save. No HTML edits are needed for ordinary copy changes.

## Navigation and links

- `Home` → `index.html` · `About` → `about.html` · `Courses` → `index.html#courses` · `Publications` → `publications.html` · `Contact` → `contact.html`
- `Admission Enquiry` and all CTAs → `contact.html#enquiry`
- The homepage course selector carries the chosen programme to the form via `?course=…`.

## Form behaviour

The enquiry form validates name, phone, email, programme and message in the browser, then POSTs JSON to FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/classeschemistry57@gmail.com`). The native form action still points at the plain endpoint for the no-JS path. Only `{"success":"true"}` is treated as delivered; any other response or network error shows a prefilled `mailto:` fallback so the enquiry can still reach the client. No success is claimed without a successful response.

**One-time activation:** FormSubmit emails an "Activate Form" link to `classeschemistry57@gmail.com`. Until that link is opened, the AJAX route returns `{"success":"false","message":"This form needs Activation..."}` and nothing is forwarded. The former `https://formsubmit.co/4079edc4317b045662d4043a5e147e27` value was the activation token, not a form endpoint — posting to it serves FormSubmit's homepage and produced a false "sent" state. Change the endpoint, recipient and subject in `js/content.js` → `contact.form`.

## Run locally

Open `index.html` directly, or:

```powershell
python -m http.server 8765
# http://127.0.0.1:8765/index.html
```

Deploy by uploading the folder to any static host. No build, environment variables or server runtime. Fonts load from Google Fonts; self-host if the site must work fully offline.

## Verification performed

- `node --check` passed on all three JS files.
- Browser render of all three pages: no console errors, no horizontal overflow at desktop and at a 390px frame.
- All anchors resolve to a real file, fragment, `tel:` or `mailto:` target; no `href="#"`.
- Mobile navigation toggles `aria-expanded` and opens/closes correctly.
- Form: empty submit produces five field errors; valid submit produces the honest preview status and no field errors.
- Lighthouse over local HTTP: Accessibility 1.00, Best Practices 1.00, SEO 1.00.

## Known limitations

- No custom backend or CMS — content editing is a `js/content.js` edit. Form delivery uses the free FormSubmit service and depends on its availability and first-use approval.
- Faculty imagery and social links are still placeholders. Reviews are static snapshots and will need refreshing manually unless a Places API endpoint is added.
- Google Fonts is an external dependency.
- No student portal, payment, LMS or admin features — outside the agreed scope.

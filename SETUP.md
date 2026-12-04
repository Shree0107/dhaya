# SETUP — Sai Chithra Impex India website

This guide covers everything you need to do yourself: run the site on your computer, replace the
placeholders with real company details, make the contact form deliver emails, and put the site online.
Do the steps in order. Each step says how to check that it worked.

---

## 1. Install the tools (one time)

1. **Node.js 20 or newer.** Download the "LTS" version from <https://nodejs.org> and install it with the
   default options. To check, open a terminal and type `node -v`. It should print `v20` or higher.
   (This computer already has Node 24.)
2. **A code editor.** VS Code (<https://code.visualstudio.com>) is fine.
3. **Git and a GitHub account.** You only need these to publish the site (step 6). Install from
   <https://git-scm.com> and sign up at <https://github.com>.

## 2. Run the site on your computer

Open a terminal **in the project folder** (`dhayabro`) and run:

```bash
npm install      # first time only: downloads the libraries (about 1 minute)
npm run dev      # starts the site
```

Open **<http://localhost:3005>** in your browser. Edits you save appear immediately.
To stop the site, press `Ctrl + C` in the terminal.

To check the finished version exactly as visitors will get it (faster, no development overlays):

```bash
npm run build
npm run start    # then open http://localhost:3005
```

> The intro animation (the "SC" logo) plays once per browser tab. To see it again, open the site in a new tab.

## 3. Replace the placeholders (the most important step)

**All text, numbers and images live in one file: `content/site.ts`.** You never need to touch any other file
for content. Open it and search for `[` to find every placeholder.

| What                              | Where in `content/site.ts`                    | Notes |
| --------------------------------- | --------------------------------------------- | ----- |
| Founding year `[YEAR]`            | `company.foundedYear`, `hero.lines`, `story.body`, `about.*` | Appears in many sentences: search for `[YEAR]` |
| Founder name                      | `company.founder`, `story.founderName`, `about.*` | Search for `[FOUNDER NAME]` |
| Address                           | `company.address`                             | |
| Phone                             | `company.phone` (as displayed) **and** `company.phoneHref` (digits only, e.g. `+919876543210`) | |
| Email                             | `company.email`                               | Write it without brackets, e.g. `info@saichithra.com` |
| WhatsApp                          | `company.whatsapp`                            | Country code + number, digits only, **no +**, e.g. `919876543210` |
| Map on the Contact page           | `company.mapQuery`                            | Your full address or the factory name as it appears on Google Maps |
| Headquarters pin on the world map | `headquarters` (lat / lng)                    | Find coordinates by right-clicking your location in Google Maps |
| Stats (years, artisans…)          | `stats`                                       | Current numbers are examples |
| Client names / logos              | `clients`                                     | See step 4 for logo files |
| Export countries                  | `countries`                                   | Name, region, latitude, longitude. Pins and the list update automatically |
| Timeline                          | `about.timeline`                              | |
| Certifications                    | `about.certifications`                        | List only certificates you actually hold |
| Case studies                      | `clientsPage.cases`                           | |
| Products, MOQ, lead times         | `products`                                    | Add or remove products freely; filters update automatically |
| Social links                      | `company.social`                              | Replace `#` with your Instagram / LinkedIn URLs |

**When all real data is in:** set `flags.showPlaceholderNotes` to `false` at the top of `content/site.ts`.
That removes the small italic notes such as "Figures shown are placeholders".

## 4. Replace images and add your logo

The site currently uses free placeholder photos from Unsplash. To use your own:

1. Put your photos in `public/images/` (create the folder). Use JPG or WebP, about 2000 px wide, and
   ideally under 400 KB each. <https://squoosh.app> compresses them for free.
2. In `content/site.ts`, replace `img("1598532163257-ae3c6b2524b6")` with the file path, e.g.
   `"/images/heritage-tote.jpg"`.
3. Update the matching `alt` text: a short description of the photo, for accessibility and Google.

**Client logos:** save each logo as SVG or PNG in `public/images/clients/`, then in `content/site.ts` write
`{ name: "Client Name", logo: "/images/clients/client-name.svg" }`.

**Company logo:** the header currently shows a typeset wordmark ("SAI CHITHRA / IMPEX · INDIA"). If you
have a logo file, send it over and it can replace the wordmark in `components/ui/logo.tsx`. The browser-tab
icon is `app/icon.svg`.

> If you keep the Unsplash photos for the pitch, they are free to use under the Unsplash licence
> (<https://unsplash.com/license>). Replace them with real factory and product photos before launch.

## 5. Make the contact form send you emails

Right now a submitted enquiry is only printed in the terminal. Formspree (free for 50 enquiries a month)
can email each one to you:

1. Sign up at <https://formspree.io> and click **New Form**. Name it "Website enquiries" and enter the
   email address that should receive enquiries.
2. Copy the form endpoint. It looks like `https://formspree.io/f/abcdwxyz`.
3. In the project folder, copy `.env.example` to a new file called **`.env.local`** and fill it in:

   ```
   NEXT_PUBLIC_SITE_URL=http://localhost:3005
   ENQUIRY_WEBHOOK_URL=https://formspree.io/f/abcdwxyz
   ```

4. Restart `npm run dev`, submit a test enquiry on the Contact page, and confirm with Formspree (they send
   a one-time verification email). From then on every enquiry arrives in your inbox.

Any other service that accepts a JSON POST also works (Make, Zapier, a Google Apps Script web app); just
put its URL in `ENQUIRY_WEBHOOK_URL`.

## 6. Put the site online (Vercel, free)

1. **Push the code to GitHub.** In VS Code, open the Source Control panel → *Publish to GitHub*, choose
   **private** repository. (Or with the terminal: create an empty repo on github.com, then
   `git add -A && git commit -m "Initial site" && git remote add origin <repo-url> && git push -u origin main`.)
   `.env.local` is ignored by git on purpose, so your settings are never uploaded.
2. Go to <https://vercel.com>, sign in with GitHub, click **Add New → Project** and import the repository.
   Vercel detects Next.js automatically.
3. Before clicking **Deploy**, open **Environment Variables** and add:
   - `NEXT_PUBLIC_SITE_URL` = your final address, e.g. `https://www.saichithraimpex.com` (or the
     `https://<project>.vercel.app` address Vercel gives you for now)
   - `ENQUIRY_WEBHOOK_URL` = your Formspree endpoint
4. Click **Deploy**. After about 2 minutes you get a live link to share with the client.
5. **Custom domain (optional):** Vercel → Project → Settings → **Domains** → add your domain, then create
   the DNS records Vercel shows at your domain registrar (GoDaddy, Namecheap…). After it connects, update
   `NEXT_PUBLIC_SITE_URL` to the domain and redeploy.

Every time you push a change to GitHub, Vercel republishes the site automatically.

## 7. After launch

- **Google Search Console** (<https://search.google.com/search-console>): add your domain and submit
  `https://yourdomain.com/sitemap.xml` so Google indexes the pages.
- **Check performance** in Chrome on the live site: right-click → Inspect → **Lighthouse** → Analyze.
  Measured locally after the Impeccable pass (December 2026, production build on a Windows laptop):
  - Desktop Performance: 97–99 on every page.
  - Mobile Performance: about 81–88, depending on the page. The best home-page runs scored 92.
  - Accessibility, Best Practices and SEO score 100 on the final build (checked on home, products and contact).

  The mobile test is very sensitive to how busy the computer is, and scores swing by about 10 points between
  runs. The live site on Vercel's servers usually scores higher than a laptop. For the real number, test the
  live address at <https://pagespeed.web.dev>. Replacing the stock photos with your own well-compressed
  photos also helps.
- **Sharing preview:** when the link is posted on WhatsApp, LinkedIn etc., the "SC" card from
  `app/opengraph-image.tsx` is shown.

## 8. Where things are (for a developer)

```
content/site.ts            ← ALL content (edit this)
app/                       ← pages: / , /about, /products, /clients, /contact, API route /api/enquiry
components/sections/       ← page sections (hero, process, map, product catalogue, contact form…)
components/layout/         ← header, footer, intro (preloader), WhatsApp button
components/ui/             ← small building blocks (reveals, page titles, buttons, marquee)
lib/                       ← image loader, form validation, map data, helpers
DESIGN.md                  ← colours, fonts, spacing, components and motion rules
PRODUCT.md                 ← audience, positioning and brand commitments
```

Useful commands: `npm run dev` (develop), `npm run build` (production build: run it before deploying to
catch errors), `npm run lint` (code checks), `npm run check:layout` (layout check, see the Changelog below).

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `npm` is not recognised | Node.js is not installed or the terminal was opened before installing. Reinstall and open a new terminal. |
| Port 3005 is already in use | Change `3005` in the `dev` and `start` lines of `package.json` to any free port (e.g. 3010) and open that address. |
| Images do not appear | Check the path starts with `/images/…` and the file is in `public/images/`. File names are case-sensitive on Vercel. |
| Form says "could not send" | `ENQUIRY_WEBHOOK_URL` is wrong, or Formspree has not been verified yet (check your inbox). |
| Build fails after editing `site.ts` | Usually a missing comma or quote. The terminal shows the line number. |
| Animations feel too much | They are automatically reduced for visitors who enable "Reduce motion" in their operating system. |

## Changelog

### Layout fixes (header, hero, story, products filter, cursor, spacing)

**Header and hero no longer overlap**
- The header now has a fixed height: 72px on phones and tablets, 88px on desktop. That height is stored once as
  `--header-h` and every page uses it for spacing.
- The header stays visible when you scroll; it no longer slides out of view. After 24px of scrolling it gets a
  solid ivory background with a thin bottom line.
- Desktop layout: logo on the left, links centred, "Request a Quote" on the right. Below 1024px a hamburger menu
  replaces the links.
- The "Request a Quote" button is hidden between 1024px and 1279px, so it doesn't collide with the links. The
  same link is in the menu, the hero and the footer.
- The small line above the hero heading that looked like an announcement bar ("Sai Chithra Impex India · Est.
  [YEAR]") is the hero's eyebrow label. It now sits inside the hero, below the header, in normal flow. (It was
  later removed in the design audit below.)
- The hero fills exactly one screen. The heading scales between 3rem and 6.5rem, with line-height 1.05 and a
  max width.
- The hero text sits at the bottom left. The buttons sit left-aligned under the subtitle, 16px apart.
- The hero now has a dark gradient (bottom and left) to keep the text readable on any photo.
- The same structure is used for the heroes on About, Products, Clients and Contact.

**Story images no longer cover the quote**
- On the home page, the two workshop photos sit in a simple grid, and the founder quote is in normal flow below
  them. There are no negative margins or overlapping layers.
- Captions in the collections grid (home page) and the factory gallery (About page) also moved from on top of
  the photos to below them.

**Products filter bar**
- The bar sticks directly under the header, only while you are in the product list. It has a solid background
  and a bottom border that spans the full screen width.
- Phones: the category buttons scroll sideways, with no visible scrollbar.
- Choosing a category scrolls the first row of products back into view below the bar, if you had scrolled past
  it.

**Custom cursor**
- Only shown on desktop: a mouse or trackpad and a window at least 1024px wide. It never appears on touch
  screens.
- It ignores clicks, blends with the colour underneath it, and disappears when the pointer leaves the window.

**General**
- Page width and spacing:
  - Every section uses one container: maximum 1400px wide, with 24 / 40 / 64px side padding on phone / tablet /
    desktop.
  - Section spacing is 96px on phones and 128px from tablet up.
- Layer order is fixed: page content 0, sticky bars 30, header 40, pop-ups 50, cursor 60.
- The WhatsApp button is 56px and sits 24px from the bottom-right corner. The footer has extra bottom padding so
  it never covers footer text.
- The page can no longer scroll sideways at any width. Animations use only fade and movement.
- The craft-process cards are sized to the screen height, so they don't crowd the header on short laptop
  screens.
- `components/sections/product-catalog.tsx` was rebuilt in full; an earlier copy was lost when the disk ran out
  of space.

**How it was checked**
- New script `scripts/check-layout.mjs` (run `npm run start`, then `npm run check:layout` in a second terminal).
- It opens every page at 1920, 1440, 1280, 1024, 768 and 390px wide in your installed Chrome.
- On the first screen it checks that:
  - the header parts don't overlap each other;
  - the hero text starts below the header;
  - the hero buttons fit on screen;
  - the page can't scroll sideways.
- It then scrolls each page to the bottom and reports any heading, paragraph, button or link that something
  else covers.
- It saves screenshots, including full-page ones at 1440px and 390px, to `screenshots/`.
- The final run found no layout problems on any page at any width.

### Custom cursor removed
- The site uses the normal browser pointer again. `components/layout/cursor.tsx` is still in the project, unused,
  in case you want it back.

### Design audit (Impeccable)

The site was audited for accessibility, responsiveness (1920 / 1440 / 1024 / 768 / 390px), performance and
consistency. Every critical and high-severity issue found is now fixed.

**Section labels removed**
- Most headings had a small spaced-capitals label above them, such as "Our Story", "Featured Collections" or
  "The Craft". Pages built from templates repeat that pattern, so it made the site feel generic.
- All 18 labels were removed, including the one above the home hero. Headings now open each section on their
  own.
- The client and country line on each case study (Clients page) now sits under its heading.

**Contrast**
- The cognac text colour is very slightly darker (`#9a5b2e` → `#91552b`). Small cognac text on the cream
  sections now meets the WCAG AA contrast minimum: 4.7:1, up from 4.3:1.
- The world-map pins and the form's success tick use the same colour token, so they changed with it.
- The top of each hero photo now has a soft dark fade. The header links and "Request a Quote" stay readable even
  over bright photos.

**Text and layout**
- Headings now wrap into even lines, and paragraphs no longer leave a single word alone on the last line.
- The text on small buttons is slightly larger (11.5px, up from 10.6px).
- About page:
  - The certifications sit in two columns until 1280px wide. At 1024px, four columns were too narrow for the
    names.
  - The intro paragraphs have a maximum line length on tablets.

**Housekeeping**
- `npm run lint` now checks only the website code. It skips the design tool files in `.claude/`.

**Still open (for later passes)**
- Mobile performance score: about 79. Most of the delay is the first-visit intro animation.
- Some links are smaller than the recommended 44px tap size on phones: the footer links and the country list.
  They still meet the WCAG minimum.

### Impeccable full pass (critique → audit)

A full design pass: critique, quieter, typeset, layout, animate, adapt, optimize, harden, polish, document and
a final audit. Content, page structure and every `[PLACEHOLDER]` are unchanged. The italic serif headings, the
ivory/cream background and the client-name marquee stay, as requested.

**Photography**
- Stock photos showing other companies' brand names or logos were replaced: Levi's, Aviation, WILD THINGS and
  U.S. Polo Assn. had been visible.
- The cluttered market-stall photo and a weak accessories photo were replaced.
- Product cards no longer swap to a second photo on hover. Several second photos showed a different product.

**Quieter**
- Removed:
  - Magnetic buttons.
  - Parallax on photos.
  - Counting-up numbers (the figures are now shown as set).
  - Pulsing map pins.
  - The sliding filter pill.
  - Smooth-scroll hijacking (Lenis): the page now scrolls natively.
- Hover zoom on photos is now 2.5% (was 5–6%).
- The paper grain sits behind the content at a lower strength. It no longer covers photos or text.
- The scrolled header is a solid ivory bar instead of frosted glass.
- Certifications are a ruled list.
- The home "clients" intro is centred, to vary the run of identical split intros.

**Type and layout**
- The largest heading size is capped at 6rem.
- Small capitals labels are 12px, with relaxed spacing and line height. Navigation is 12px.
- Paragraphs stay under 72 characters wide, and lead paragraphs under 60.
- "Impex · India" under the logo is larger (11px, was 8.8px) and readable on phones.
- One section rhythm, and one 4rem/5rem gap from a section intro to its content.
- The 01–06 numbers on the collection cards and in the mobile menu were removed. The six process steps keep
  their numbers, because there the order means something.

**Motion**
- Reveals are a short 14px fade-up, once per element.
- Page titles slide up from a mask.
- The page change curtain is 0.5s (was 0.8s).
- Under "Reduce motion":
  - No intro, curtain or marquee movement, and no sliding.
  - Hover colour changes still happen, quickly.
- The client marquee pauses on hover, on keyboard focus and with its new Pause button (WCAG 2.2.2).
- The "Six steps" section is a simple stacked list on phones, instead of scroll-driven sideways movement.

**Phones and tablets**
- Every link and button is at least 44×44px on touch screens. This covers the footer links, the country
  list, the phone/email links, "Read our story"-style links and the logo.
- Product dialog: on phones the Close button stays pinned while you scroll.
- The catalogue filter row fades at the right edge, to show that it scrolls.
- The floating WhatsApp button is hidden on the Contact page, which has its own WhatsApp button.

**Speed**
- Intro animation:
  - Pure CSS, and shorter (1.7s, was about 3s).
  - Shown once per browser session.
  - Never shown with "Reduce motion".
- Page titles appear without waiting for JavaScript.
- No page loads an animation library any more. Reveals, page titles, the menu, dialogs, the map and the
  success tick are CSS, with one small scroll observer. First-load JavaScript per page is now 142–157 kB
  (it was 189–212 kB).
- Fonts:
  - Only the upright serif is preloaded. The italic serif and the body font load just after.
  - All three keep `display: swap`.
- Sections below the first screen are laid out only as they approach the viewport (`content-visibility`).
- `npm run build` now uses Turbopack. The webpack build on Windows does not add the font preload tags (a
  Next.js 15.5 bug), and the Turbopack build does.
- Modern browser targets (`browserslist` in `package.json`) drop old-browser code.

**Robustness**
- Enquiry form:
  - Each select has a visible chevron.
  - Focus moves to the first invalid field on submit.
  - The button reads "Sending…" and is disabled while sending.
  - A failed send (offline, or the server returns an error) keeps everything the visitor typed and says how
    else to reach you.
- All internal links return a page. Social links still set to `#` show as plain text, not dead links.
  `/any-unknown-address` shows the styled 404 page.
- The map on the Contact page shows a visible cognac focus ring when you tab into it.

**Documentation**
- `DESIGN.md` was rewritten from the code: colours, type scale, layout, components, motion and do/don't rules.
- `.impeccable/design.json` holds the same system for the Impeccable design panel.
- `PRODUCT.md` records the audience, positioning and brand commitments.

### Clients: real names, testimonials removed

- The client list now shows the real names Saisons and Williams (home marquee and the Clients page). The names repeat
  in the marquee so it stays full; screen readers hear each name once.
- The sample testimonials were removed from the home page, the Clients page and `content/site.ts`.
- Fonts are now self-hosted in `app/fonts` (Cormorant Garamond 300/400 upright and italic, Manrope variable; all
  SIL Open Font Licence). The build no longer downloads them from Google Fonts, which had made Vercel builds fail
  at random.
- `.vercelignore` keeps local tool folders (`.claude`, `.impeccable`) and env files out of Vercel uploads.
- Live site: https://dhayabro.vercel.app (Vercel project "dhayabro"; `NEXT_PUBLIC_SITE_URL` is set there).

### Five core pages completed

- New **Process** page (`/process`, in the menu): material selection, designing, cutting, stitching, quality checking
  and packaging. The steps live in `craftProcess` in `content/site.ts` and are shared with the home page section,
  which now links to the page. The hero is `processPage`.
- **About** has a vision, mission and values section (`about.vision`, `about.mission`, `about.values`).
- **Products**: every product card has a "Wholesale enquiry" link that opens the contact form with the product filled in.
- Header: at 1024px the links sit to the right of the logo (centred from 1280px), so the logo stays on one line.

### Handbag motion pass: "the stitch and the reveal"

- **Fixed:** on the home Process section the progress line ran through the step text on short or wide screens. The
  line now sits in its own row (not floating over the cards) and the photos leave room for longer captions. Checked
  at 768, 1024, 1280, 1440, 1720 and 1920px wide.
- **Stitch line** (`components/ui/stitch-line.tsx`): a gold saddle-stitch that sews itself in. Used for the home
  Process progress, the About timeline and the Process page.
- **Lid reveal** (`data-lid`): photo frames open upward like a bag flap as they scroll in. Collections, product
  cards, About gallery, Process steps (phones/tablets) and the Contact map.
- **Hero:** the photo settles with a slow zoom-out after the intro; on scroll it draws in to a framed picture and
  the copy fades.
- **Collections:** on hover the caption slides up and Bags crossfades to a second photo (`hoverImage` in
  `content/site.ts`).
- **Parallax:** framed photos (story section, closing band) drift a few percent; tablet and desktop only.
- **Process page:** "anatomy of a bag". On desktop the photo stays pinned and changes with each stage, a stitch
  line sews down beside the steps and each step number fills in once reached. Phones keep a simple list.
- **Products:** cards glide to their new places when you change the filter, the card photo grows into the product
  panel, and on phones you can swipe between a product's photos.
- **Page change:** a quiet 0.6s fade-up replaces the dark curtain.
- All of it is CSS plus a few lines of script (no animation library). Browsers without scroll timelines or View
  Transitions (Firefox) get the static version. With reduced motion turned on, everything is shown still.
- Lighthouse after the change: desktop 98–99 (home, products, process), accessibility 100. Mobile varies run to run
  on this laptop (home 84–89, products 78–83, process 89); before this pass products was 78–84.
- **Collections (home):** now an even grid (3 columns on desktop, 2 on tablet, 1 on phones). All tiles are the same
  shape and each row lines up; the intro text starts on the same line as the third tile.
- **Process steps (home):** the six cards now share one top line. Every photo, rule, title and description sits on
  the same line, and titles share the height of the tallest, so a two-line title no longer pushes its card out of step.

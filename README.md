# Royal Jigmeling Golf Club — website prototype

Clickable static demo of the Royal Jigmeling Golf Club site and its five companies (golf, hotels, nurseries, mines, real estate), plus sports venues, services, a customer account and an executive dashboard, across Gelephu Mindfulness City.

Everything is simulated: no payment is taken, nothing is reserved, and prices and availability are sample data. Bookings are kept only in the visitor's browser.

## Design

The look follows the sample site in the client's reference video (`WhatsApp Video 2026-12-23 at 10.08.29 (1).mp4`):

- **Top of every page:** a slim dark-green utility bar (location, weather, search, account, bag), then a white sticky header with the crown crest, the main menu and a gold **Book & shop** button.
- **Page title band:** a solid forest-green band with the company as a gold eyebrow (*Golf company*, *Hospitality company*…), a Georgia title and one line of text, then a notice strip that says what is simulated.
- **Body:** a white form card (fields, then an *Estimated demo total* box and a green request button) beside a picture card with short sections and outline buttons such as *Enquire*. Catalogues (plants, materials, services, facilities) are grids of picture cards.
- **Type and colour:** Georgia for headings, Helvetica/Arial for text; forest green `#1e4331`, gold `#c6a35a`, warm white `#f4f2ec`. All in `css/base/tokens.css`.

The video shows one hotel and one nursery. This prototype keeps its several properties, sports venues, account and executive dashboard, drawn in the same style. Buttons such as *Enquire*, *Register interest* and *Contractor enquiry* create an **Enquiry** record that appears in the account and the operations queue, with no charge.

## Run it

There is no build step. Use any one of these:

- **Open the file:** double-click `index.html`.
- **VS Code:** right-click `index.html` → *Open with Live Server* (Live Server extension).
- **Node:** `npm start` → <http://localhost:3000>
- **Python:** `python3 -m http.server 8000` → <http://localhost:8000>

## Project structure

```
royal-jigmeling-golf-club/
├── index.html                  Page shell: header, nav, <main id="v">, footer, dialog; links all CSS and JS
├── assets/
│   ├── icons/favicon.svg       Club crest
│   └── images/
│       ├── site/               Hero and section photos (hero, golf, lodge, pool, valley…)
│       ├── rooms/              Hotel room photos (deluxe, premium, executive-suite)
│       └── plants/             Nursery product photos
├── css/
│   ├── base/                   tokens (colours, fonts) · reset · responsive breakpoints and motion
│   ├── layout/                 utility bar, header + mobile nav · footer
│   ├── components/             core UI (buttons, forms, cards, estimate box, side card, tables)
│   │                           · page title band and notice strip · selectable cards
│   │                           · property rail · dialog and toast
│   │                           · motion (intro, entrances, reveals, hover, header; loaded last)
│   └── pages/                  home · golf · hotel · nursery · mines · real-estate · services · sports · dashboards
└── js/
    ├── data/                   Sample content: images, companies, golf, hotels (with room walkthroughs),
    │                           nursery, mines, real-estate, services, sports, weather normals, map positions
    ├── core/                   utils · state (S, U, localStorage) · availability · pricing · properties
    ├── services/weather.js     Live forecast from Open-Meteo, demo fallback when offline
    ├── ui/                     drawings (SVG/canvas illustrations) · parts (live summaries, form fields) · chart
    │                           · motion (when and what animates) · map (estate map) · tour (room walkthrough)
    ├── views/                  One file per page; each adds V.<route> and returns that page's HTML
    ├── app/                    router (hash routes) · dialogs (toast, receipts, cart) · actions (clicks, inputs)
    └── main.js                 Global listeners and start-up
```

## How it works

- **Routing.** The URL hash picks the page: `#golf`, `#hotel`, `#account`… A property can be added after a slash: `#hotel/river`, `#nursery/hill`, `#villas/river`, `#sports/hall`. An unknown hash shows the home page. See `js/app/router.js`.
- **Views.** `js/views/*.js` each register one page on the `V` object. The router puts `V[route]()` into `<main id="v">`.
- **State.** `S` holds bookings, the cart and the profile, and is saved to `localStorage` under `rjgc-demo-1`. `U` holds on-screen selections such as dates, players and the chosen room, and is not saved. *Account → Reset the demo* clears both.
- **Actions.** Buttons carry `data-a="actionName"`, handled in `js/app/actions.js`. Inputs carry `data-m="path.to.value"` and update `U` directly.
- **Load order matters.** The scripts are plain `<script>` tags (not ES modules) that share one global scope, so the order in `index.html` is the dependency order: data → core → services → ui → views → app → main. This is also why the site works when opened straight from disk. Stylesheets keep the original cascade order, so keep their order too.

## Room walkthroughs and the estate map

Both are sample content for the demo, labelled as such on the page and in the status register.

- **Room walkthrough.** Every window in the hotel picker opens a dialog with a sample "video" of that room: slow pans and cross-fades across the room pictures, with play/pause, a scene bar, a timer and a strip of photos. The last scene is the view from the window, which depends on the hotel and the floor. A free room is also selected; an occupied one can be previewed but not booked. The scenes are `TOUR` and each hotel's `vw` in `js/data/hotels.js`; the player is `js/ui/tour.js`. With reduced motion it does not play by itself or pan.
- **Estate map.** A drawn concept map of Gelephu Mindfulness City, not to scale, with a pin for every place of the five companies: the course, hotels, nurseries, developments, sports venues and the mine. It is on the home page (all companies) and at the foot of the golf, hotel, sports, nursery, mines and real estate pages (filtered to that company). Choosing a pin or a name shows the place and a link to open it. Positions are in `js/data/map.js`: a property's area places it in a zone, so a new property appears on the map without extra work. The drawing and pins are `js/ui/map.js`.

## Admin console

`admin/index.html` is a separate staff console for the parent company and its five companies, built from the business plan. Open it from **Admin** in the site's top bar (phone menu: **Admin** button; footer: **Admin console**), or open the file directly. It is a design: every figure is static sample data, except the Royal Project funding position, the pending bills and the golf course budget total, which come from the business plan. Nothing is saved; decisions made on screen last until the page reloads.

- **Login:** `admin/login.html`, username **Admin**, password **Admin** (the username ignores case; the password does not). The page shows them under the **Log in** button. The console sends anyone who isn't logged in to this page and returns them to the page they asked for. Logging in lasts until the tab is closed or **Log out** is pressed (top bar, right; also at the bottom of the sidebar), which returns to the login page with a "You've logged out" message. It is checked in the browser, with no server, so it keeps casual visitors out but does not protect anything. The account is set in `admin/js/core/auth.js`.
- **Pages** (`#overview`, `#finance`, `#approvals`…): group overview, finance and funding, approvals under the delegation of authority, development roadmap, one page per company, bookings and orders, customers, people, compliance and risk, monthly reports and settings.
- **Structure:** the same pattern as the site, in its own folder. `admin/login.html` with `admin/js/login.js` and `admin/css/login.css` for the login page, `admin/js/core` (login check, formatting, icons, UI blocks, SVG charts, state), `admin/js/data` (one file of sample data per area, ready to swap for API calls), `admin/js/views` (one file per page, each adding `V.<route>` and any drawers `DR.<kind>` and actions `ACT.<name>`), and `admin/js/app.js` (sidebar, routing, drawer, search palette, notifications). Brand colours and fonts come from `css/base/tokens.css`.
- **Keys:** `⌘K` / `Ctrl K` or `/` opens search; `Esc` closes drawers and menus; arrow keys read chart values. Every chart has a table view.

## Motion

Slow, eased motion in the club's green and gold. All of it is decoration: every effect ends in the normal page, and visitors who ask their system for reduced motion get the plain page with no intro.

- **Brand intro.** On every page load, including a reload or a link straight to a page such as `#golf`, the crest draws itself and a green curtain lifts. A click or key skips it.
- **Page entrances.** On every page change the gold eyebrow wipes in, the title's words rise out of a soft blur, and the blocks below follow one after another. On the home page the photo opens like a curtain and the weather card rises.
- **Scroll reveals.** Lower sections rise into place as they come into view. The estate figures and executive KPIs count up, bars grow, and the revenue chart's columns rise.
- **While using a page.** Estimates roll to the new total as options change. Filters and tabs bring in their new items in sequence (tee times, plants, machines). A chosen tee time, hour, room or machine gives a small press. The bag count pops when it changes.
- **Finish.** Green title bands carry faint contour lines that drift slowly (`assets/images/site/contours.svg`). The header turns frosted once you scroll, with a gold reading-progress line. Cards lift and their photos zoom slowly on hover, and filled buttons get a light sweep. Dialogs rise in and fade out, and the toast shows a shrinking gold timer line.

How it fits the code: views are re-rendered whole on most clicks (`refresh()`), so `js/ui/motion.js` marks blocks only when a page is entered. Around each `refresh()` it keeps not-yet-seen blocks waiting and rolls changed totals. It also holds back the start-up weather re-render until the entrance has played.

## Common changes

| To change… | Edit |
|---|---|
| Prices, rooms, plants, materials, plots, venues | `js/data/<area>.js` |
| Colours and fonts | `css/base/tokens.css` (system fonts, no web-font link) |
| A page's band title, line or notice | The `hero(...)` call at the top of `js/views/<page>.js` |
| A page's layout or text | `js/views/<page>.js` and `css/pages/<page>.css` |
| Booking rules or price formulas | `js/core/pricing.js`, `js/core/availability.js` |
| Navigation or footer links | `index.html` |
| Animation look and timing, or removing one effect | `css/components/motion.css` |
| What animates and when (reveal order, swaps, count-ups) | `js/ui/motion.js` |
| A photo | Replace the file in `assets/images/…` (same name), or add it and register it in `js/data/images.js` |
| A room walkthrough's scenes, captions or window views | `TOUR` and each hotel's `vw` in `js/data/hotels.js` |
| Where a place sits on the estate map | `ZONES`, `COURSE` and `MINE` in `js/data/map.js` |

**Adding a page**

1. Create `js/views/<name>.js` containing `V.<name> = function () { return \`<section class="band w">…</section>\`; };`
2. Add `<script src="js/views/<name>.js"></script>` to `index.html` after the other views.
3. Link to it with `<a href="#<name>">` in the nav, and add a title to `NAMES` in `js/core/properties.js` so search can find it.
4. Optional: add `css/pages/<name>.css` and link it after the other page styles.

## External services

- **Open-Meteo:** live weather for Gelephu (no API key). Offline, the page shows demonstration weather.

## Deploy

Upload the whole folder to any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3 or an nginx/Apache folder. No server code or environment variables are needed. Leave out the reference video (`*.mp4`, 15 MB): no page uses it.

## Notes

- The JavaScript keeps the original prototype's compact style. Run `npm run format` (Prettier) to expand it into readable, multi-line code.

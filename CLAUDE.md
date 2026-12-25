# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, clickable prototype for Royal Jigmeling Golf Club (Gelephu, Bhutan) and its five companies: golf, hotels, nurseries, mines and real estate. It is two separate apps that share brand tokens:

- **Public site:** `index.html` + `css/` + `js/`. Visitors book tee times, rooms and courts, shop plants, price materials, request services and explore villa plans.
- **Admin console:** `admin/` (entry `admin/index.html`, gated by `admin/login.html`). A staff console design for the parent company.

Everything is simulated. No payment, no server, no database. Keep that true: any new booking, price or figure is sample data, and the UI labels it as such (`tag('sim')`, `tag('price')`, `tag('prop')`, `tag('pend')` on the site; the "Sample data" tag and `DEMO` toasts in the console).

## Commands

There is no build step, bundler, test suite or linter.

- `npm start` serves the folder at http://localhost:3000 (`npx serve`). `python3 -m http.server 8000` also works, and so does opening `index.html` from disk.
- `npm run format` runs Prettier over **every** HTML/CSS/JS file. It expands the public site's compact one-line code into a huge diff, so only run it when asked.
- Admin login: username `Admin` (case-insensitive), password `Admin`. Set in `admin/js/core/auth.js` and kept in `sessionStorage`.

To check a change, serve the folder, load the affected route (e.g. `#hotel/river`, `admin/index.html#finance`) and watch the browser console. A script error usually blanks the whole page, because every view renders from one global scope.

## Architecture shared by both apps

- **No modules.** Scripts are plain `<script>` tags that share one global scope, so the page works from `file://`. **The order of the tags in each HTML file is the dependency order.** A new file must be added there in the right place. Stylesheet order is the cascade order, so keep it too.
- **Hash routing, string-template views.** Each file in `views/` adds a function `V.<route>` that returns an HTML string. The router puts it into the main element (`#v` on the site, `#view` in the console). An unknown hash falls back to the home page (site) or overview (console).
- **Event delegation by data attributes.** There are no per-element listeners. One document-level click handler dispatches `data-a="name"` to an action table. Inputs write state through data attributes, then trigger a re-render.
- **Whole-view re-render.** Most clicks and inputs re-render the entire view. Both renderers restore focus, caret position and scroll afterwards. Never keep DOM state or attach listeners inside a view's HTML; put state in the state objects.

## Public site (`js/`)

Load order: `data → core → services → ui → views → app → main.js`.

- **State** (`js/core/state.js`): `S` holds records (bookings, orders, quotations, enquiries), the cart and the profile, saved to `localStorage` under `rjgc-demo-1`. `U` holds on-screen selections (dates, players, chosen room) and is not saved. `fresh()` / `freshU()` define both shapes and seed sample records. `start()` in `main.js` restores `S` only if it has `recs`, `user` and `cart`, and migrates old cart keys. If you change the shape of `S`, handle old saved data there.
- **Actions** (`js/app/actions.js`): `data-a` → `A[name](el, dataset, event)`. `data-a="set" data-p2="golf.holes" data-v="9"` sets a `U` path through `setp()`. `setp()` also holds the side-effect rules (changing a date clears the chosen tee time, picking a property resets its selection, clamping). Form fields use `data-m="path"`: typed inputs update live, while selects, checkboxes and dates call `refresh()`.
- **Live parts** (`js/ui/parts.js`): while the user types, the view is **not** re-rendered. Only the `part(k)` blocks (`<div data-p="k">`) are re-rendered from `parts[k]()`, so the focused field is never replaced. Add `data-r` or `data-c` to an input to force a full `refresh()` instead.
- **Records** (`js/app/dialogs.js`): `book(co, type, title, {date, total, lines, meta, site})` creates a record with status `Received`, saves it and shows a receipt. The account page and the executive dashboard read every record. The status flow is Received → Confirmed → Completed, or Cancelled.
- **Simulated availability** (`js/core/availability.js`): `rnd(string)` (`js/core/utils.js`) is a deterministic hash, so every date, room and court looks equally busy on each visit. Records that are not cancelled (`live()`) are added on top. That is how a booking takes up a tee slot, room night, court hour or plant stock, and how cancelling frees it. Use the same pattern for anything new that can be booked.
- **Multiple properties** (`js/core/properties.js`): hotels, nurseries, developments and venues each come in several sites. `PG` maps a page to its list and its `U` key; `cur(page)` returns the selected one; `pickP()` switches it; `rail(page)` draws the chooser. Routes take a property after a slash: `#hotel/river`, `#nursery/hill`, `#villas/river`, `#sports/hall`.
- **Pricing** (`js/core/pricing.js`): `golfCalc`, `hotelCalc`, `cartCalc` (per nursery; wholesale tiers come from `TIER`), `minesCalc` (haulage = tonnes × km × `TK`), `hireCalc`. They all return line items plus a total, which feed `rows()` / `est()`.
- **Motion** (`js/ui/motion.js`, styles in `css/components/motion.css`): because views re-render, entrance animations are driven from JS. `Motion.enter()` runs once per page visit. `Motion.snap()` / `restore()` wrap `refresh()` so blocks the visitor hasn't seen yet stay hidden and changed totals roll to the new figure. `Motion.swap(path)` animates what a filter just replaced. Every effect must end in the normal page, and reduced motion (`html.ni`) skips all of it.
- **Weather** (`js/services/weather.js`): fetches the Open-Meteo forecast (no key, 6 s timeout) and falls back to `demoWx()`, built from the climate normals in `js/data/weather.js`.
- **Room walkthrough** (`js/ui/tour.js`): every hotel window calls `roomTour()`, which opens the dialog with a sample "video". It is a `requestAnimationFrame` player that pans and cross-fades the scenes from `tourOf(hotel, room)`, which combines `TOUR` with the hotel's `vw` window view in `js/data/hotels.js`. The dialog is not part of `#v`, so `refresh()` leaves the player alone. The loop stops when the dialog closes or its content is replaced.
- **Estate map** (`js/ui/map.js`, positions in `js/data/map.js`): `gmap(pageKey, company, title, line, {sand|pt0})` returns a whole section, and each page keeps its own filter and pin in `U.map[pageKey]`. `SITES()` builds the places from `HOTELS`, `NURS`, `DEVS`, `VENUES`, `COURSE` and `MINE`. A property is placed by its area (`a`) through `ZONES` plus a `FAN` offset. Pins and list items carry ids (`gp-…`, `gl-…`) so that `refresh()` puts focus back on the right one.
- **Images**: register each one in `js/data/images.js` (`IMG[key]`). `pic()` captions `valley` and `r1`–`r4` as concept images and everything else as stock photos.
- **Adding a page**: create `js/views/<name>.js` with `V.<name>`, add its `<script>` tag after the other views in `index.html`, link it from the nav and footer, and add its title to `NAMES` in `js/core/properties.js` so search finds it.

## Admin console (`admin/`)

Load order: `core/auth.js` (in `<head>`, redirects to `login.html` before anything is drawn) → `core` → `data` → `views` → `app.js`. The console reads brand tokens from `../css/base/tokens.css`.

- **Registries** (`admin/js/core/state.js`): `V[route]()` returns page HTML, `DR[kind](id)` returns a drawer `{eb, title, meta, body, foot}`, and `ACT[name](el, e)` handles `data-a` clicks. Each view file fills in its own `V`, `DR` and `ACT` entries.
- **State `A`** lives in memory only. A reload resets everything. `A.tab` holds tab selections (`data-a="tab" data-k data-v`, read with `T(key, default)`). `A.f` holds filters (`data-a="set" data-p data-v`, or inputs with `data-f="path"`; read with `F(path, default)`). Actions such as approval decisions change the sample data arrays directly, then call `rerender(el)` and `refreshDrawer()`.
- **Drawers**: a row with `data-a="open" data-k="<kind>" data-id="<id>"` opens `DR[kind](id)`. Focus is kept inside the drawer and returns to the row when it closes.
- **Charts** (`admin/js/core/charts.js`): a view calls `viz(id, spec)` and puts the returned placeholder in a card. After each render, `mountViz()` draws every chart as SVG at the container's real width, and draws them again on resize or sidebar collapse. Every chart has a table twin toggled with `tvBtn(id)`. Keep that twin, because it is the accessible view.
- **Navigation and search** (`admin/js/app.js`): the `NAV` array builds the sidebar, breadcrumbs, `PAGES` and the ⌘K / `/` search palette. To add a page, write `V.<route>` in `admin/js/views/`, add its script tag, and add a `NAV` entry. The palette also searches bookings, customers and people from the data files.
- **Data** (`admin/js/data/*.js`): one file per area, written to be swapped for API calls later. `ENT` / `EK` in `group.js` define the five companies, their order and their chart colours. Only `FUNDS`, `BUDGET.total`, `PENDING_BILLS`, `ALLOCATION` and `EXCLUDED` come from the business plan (`ROYAL JIGMELING GOLF CLUB business plan.docx`, git-ignored and kept out of the public repo). Phases, positions and report sections follow its section numbers. Everything else is invented sample data.

## Code style

- **Public site JS is deliberately compact:** dense one-liners, short names (`S`, `U`, `V`, `A`, `$`, `$$`, `nu`, `day`, `cur`). Match the style of the file you are editing instead of reformatting it. Admin JS is ordinary readable multi-line code with JSDoc-style comments.
- Escape any user-entered or record text with `esc()` before putting it in a template.
- Format money with `nu()` (`Nu. 1,234`, with a non-breaking space). Dates are ISO `YYYY-MM-DD` strings built with `day(n, from)` at local noon, and shown with `nice()`.
- `.editorconfig`: 2-space indent, LF, UTF-8.
- Colours and fonts live in `css/base/tokens.css`: forest green `#1e4331`, gold `#c6a35a`, warm white `#f4f2ec`, Georgia headings, system sans for body text, no web fonts. Each company's chart colour is set in `CO` (`js/data/companies.js`) and in `ENT` (admin).

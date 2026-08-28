# Abidjan–Lagos Corridor Dashboard

## Latest update

- Map images no longer get cropped — they now scale to fit inside their card
  (letterboxing on the sides/top if the aspect ratio doesn't match exactly) instead
  of being cropped to fill it.
- Regional page: "Extended" renamed to "Expanded" throughout (catchment area
  sections), "Electricity Map" renamed to "Electricity," and "Oil & Gas
  Infrastructure" moved up to sit right under "Infrastructure & Networks."
  Added short subtext under several titles where it adds useful context.
- Country pages restructured: demography, production areas, dry ports, and both
  land cover maps are now one combined "Country Maps" section (previously five
  separate subsections, which made each single map render very large). "Production"
  renamed to "Production Areas."
- Removed the separate static "Cluster Maps" gallery on country pages — those
  images now appear directly inside the "Explore Cluster Project Data" cards, so
  there's one cluster section instead of two. Each card still links to that
  cluster's interactive PIM page, and still flags fatal-flaw clusters.
- Interactive map recolored: cluster markers are now mustard yellow, fatal-flaw
  clusters are red, and the Abidjan–Lagos Highway line is a thicker dark green.
  Legend updated to match.


- Project data replaced with your `prj_list_json_v3.geojson` (fixes Cluster 2).
- A note now appears on the interactive map and every cluster page: "Project locations
  shown are approximate, not exact."
- **Regional and country map pages are now fully pre-wired with your real filenames.**
  You don't need to edit any HTML or JSON — just copy your PNGs into the exact folders
  below with their exact current names, and they'll appear automatically:

  | What | Goes in | Example |
  |---|---|---|
  | 19 regional maps | `assets/regional/` | `13 Infrastructure.png` |
  | Demography / production / dry ports / land cover (25 files, 5 per country) | `assets/countries/` | `03 Nigeria demography.png` |
  | 25 static cluster map posters | `assets/countries/clusters/` | `35 Cluster 2 - v3.png` |

  Keep every filename **exactly** as you have it now (including spaces, punctuation,
  capitalization) — the page code already expects these exact names. Until a file is
  copied in, its card shows a small "Missing: ..." message instead of a broken-image
  icon, so it's obvious what's still needed.

  One thing worth flagging: I assumed the "All Clusters Overview" regional map is your
  original `60 All Clusters - v4.png` (you didn't give a filename for that one in your
  list — the numbering pattern strongly suggests it, but confirm the file is actually
  named that).

  Note: cluster numbering intentionally skips 16 — there are 25 clusters total
  (IDs 1–15 and 17–26), not 26.


- **Basemap switched to plain OpenStreetMap tiles.** It went CARTO → Esri → OSM.
  CARTO's free tiles now show an "API key required" watermark; Esri's basemaps are
  tied to ArcGIS Online licensing terms that get murky once you're deploying to a
  client with no ArcGIS account of their own. OpenStreetMap tiles are unambiguously
  free for any use — commercial, client-facing, redistributed — forever, with no
  account or key needed on your end or the client's. Only requirement is the visible
  attribution link already in the code, and not sending unusually heavy traffic
  their way (a non-issue for a dashboard like this).


- Clicking any map image on `regional.html` or a country page now opens it full-scale
  in a lightbox overlay (click outside the image, press Escape, or click the × to
  close). No extra code needed per image — just add a normal `<img>` tag inside a
  `.thumb` div and it works automatically, on images already on the page and ones
  added later via JavaScript.
- "CPCS" removed from the header on every page (previously only done on the
  interactive map).
- `country.html` map cards now support an optional `"img"` field in
  `assets/countries.json` — previously they could only show placeholder text.


- **Click-to-enlarge map images**: any map you drop into `regional.html` or
  `country.html` now opens full-size in an on-page overlay when clicked — no page
  reload, click outside the image or press Esc to close. Handled by
  `assets/lightbox.js`, already linked from both pages. No extra step needed when
  adding new images — just add the `<img>` tag as described below and it's
  automatically clickable.
- Filter labels on the interactive map renamed to "Dominant Category" / "Dominant
  Sector" for clarity.
- The Abidjan–Lagos Highway and Expanded Catchment Area layers now render *below*
  the project/cluster markers (both on the corridor overview and on each cluster
  page), so markers are never hidden underneath them.
- All remaining "For Parnian" build-notes boxes removed from every page.


- Now built from `prj_list_json_v2.geojson` (your most recent export).
- The corridor overview map (`index.html`) no longer color-codes clusters by category
  — all clusters render in one uniform color, distinguished only by size (project
  count) and the fatal-flaw hollow marker.
- The Abidjan–Lagos Highway and Expanded Catchment Area are now drawn on the overview
  map as static reference layers (`assets/corridor.geojson`, `assets/catchment.geojson`),
  matching your original regional map's legend.
- Cluster pages show each project's `Note` field when present (omitted when blank).
- The "For Parnian" build-notes box was removed from cluster pages (still present on
  `regional.html`, since that page still needs real map images dropped in).
- "CPCS" removed from the interactive map's header.


## ⚠️ Read this first — why the map looked empty

If you double-click `index.html` and only see the legend/filter boxes but no dots on
the map, that's expected — it's not broken. Browsers block a page from loading local
files (like the project data) when you open it by double-clicking, for security
reasons. It only shows the placeholder chrome, not the actual clusters.

**The fix: put the site online.** It takes two minutes and needs no technical
knowledge. Do this:

1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)** in your browser.
2. Drag the **entire `abidjan-lagos-dashboard` folder** (the one with `index.html`
   inside it) onto that page.
3. Netlify gives you a live web address in a few seconds — something like
   `random-name-123.netlify.app`. Open it.
4. The map, filters, hover popups, and cluster click-through will all work normally.

That's it — no account required for a first try (you can sign up free afterward to
keep the link permanently and rename it). Share that link with your team the same way
you'd share any website.

*(If you're comfortable with a terminal, running `python3 -m http.server` from inside
the folder and opening `http://localhost:8000` works too — same underlying reason:
it needs to be served by something, not opened as a bare file.)*

## If the map still shows no data after deploying

The site now shows a small red error box on the page itself if it can't load the
project data, instead of failing silently — so the first step is just to look at
what it says. Usually it's one of:

- **You dragged an older/cached copy of the folder.** Re-download the zip from this
  conversation and use that exact one.
- **Only part of the folder got uploaded.** Make sure the `assets` folder (with
  `clusters.geojson`, `projects.geojson`, `symbology.js`, etc. inside it) sits right
  next to `index.html` — not missing, not nested one level deeper than it should be.
- For more detail, open the browser's DevTools (press **F12**, or right-click →
  Inspect) and check the **Console** tab for a red error message, and the **Network**
  tab to see whether `assets/clusters.geojson` loaded with a 200 or failed with a 404.

---

## Status: real data loaded ✅

`assets/projects.geojson` now contains your actual shapefile data, including your
own `Fatal_Flaw` attribute — **118 projects across 25 clusters and 5 countries**.
`assets/clusters.geojson` was regenerated from it automatically. Clusters 23 (Iron)
and 24 (Manganese), both in Côte d'Ivoire, now correctly show as fatal-flaw clusters
on the corridor overview map — matching your original regional map exactly.

A few other things worth knowing about the conversion:

- Your shapefile's `Project_Ty` field → `category`, `Sector` → `sector`. Both already
  matched the values hardcoded in `assets/symbology.js` exactly, so no palette changes
  were needed.
- Every feature in your shapefile is a **Point** geometry — even the 19 features
  tagged `Line` in the `geometry` attribute (roads, pipelines) are a single reference
  point, not a mapped route. `cluster.html` shows these with a dashed ring around the
  icon and labels them "Linear project · reference point" in the tooltip, rather than
  drawing a fake road path. If you later digitize actual route geometry for these, the
  site is ready to render true `LineString` features (see `lineStyle()` in
  `symbology.js`) — just add the field back as `"geometry": {"type": "LineString", ...}`.
- Cluster 18's `ClustName` had two different values in the source data ("Ashanti" and
  "Kumasi") — the aggregation script used the majority value ("Kumasi") and printed a
  warning. Worth fixing at the source if that matters for reporting.
- Your `Fatal_Flaw` attribute (True/False text) is now mapped to `fatal_flaw` on each
  project. Clusters 23 and 24 both have flagged projects and now render as hollow
  fatal-flaw circles on the corridor overview, matching your original map.
- To re-run the conversion yourself later (e.g. after further cleaning the data),
  hand me a fresh GeoJSON/shapefile export and I'll regenerate `projects.geojson` and
  re-run `python3 scripts/build_clusters_geojson.py` to rebuild the whole site.

## What's included

```
site/
├── index.html              → Interactive corridor map (hover popups, filters, click-through)
├── cluster.html             → Interactive cluster project map (reads ?id=N, real symbology)
├── regional.html            → Static regional maps gallery
├── country.html              → Static per-country page template (reads ?c=slug)
├── assets/
│   ├── style.css             → All styling
│   ├── symbology.js           → Category colors + sector shapes (matches your cluster-map legend)
│   ├── projects.geojson       → Project-level data (points + lines) — REPLACE with your shapefile export
│   ├── clusters.geojson       → Corridor-wide overview dots — AUTO-GENERATED from projects.geojson
│   └── countries.json         → Per-country page content — REPLACE with real content
├── scripts/
│   └── build_clusters_geojson.py  → Regenerates clusters.geojson from projects.geojson
```

## Two-layer data model

This mirrors how your data actually exists: a **shapefile of individual projects**
(points for facilities/jetties/plants, lines for roads and rail, each with its own
`category` and `sector`), rolled up into **26 corridor-level clusters** for the
overview map.

- **`assets/projects.geojson`** — one feature per project. This is what `cluster.html`
  reads to draw the real map you're used to (like your "Cluster 2: Lekki" sheet),
  with the same category colors and sector shapes as your legend.
- **`assets/clusters.geojson`** — one point per cluster, used only by the corridor-wide
  `index.html` overview. **Don't edit this by hand** — regenerate it any time
  `projects.geojson` changes:

  ```bash
  cd scripts
  python3 build_clusters_geojson.py
  ```

  This groups projects by `cluster_id`, computes each cluster's centroid, project
  count, and dominant category, and writes a fresh `clusters.geojson`. No extra
  libraries needed (standard-library Python 3 only).

Currently `assets/projects.geojson` only has real-looking sample data for **Cluster 2
(Lekki)** — built from your uploaded map — so you can see the whole pipeline work
end to end. The other 25 clusters still show placeholder dots on the overview map
until you add their real projects.

## 1. Export your shapefile and replace `projects.geojson`

In ArcGIS Pro: **Analysis > Tools**, search **"Features To JSON"**, run it on your
projects layer, and check **"Format As GeoJSON."** Keep every attribute field you
have — but for the site to work out of the box, make sure these exact property
names exist (rename fields first if needed, or just adjust the JS in `cluster.html`
and `symbology.js` to match your real field names):

| Field | Example value |
|---|---|
| `name` | `"Dangote Oil Refinery"` |
| `category` | `"Economic Anchor"` / `"Strategic Infrastructure"` / `"Infrastructure Densification (IDP)"` |
| `sector` | `"Automotive"`, `"Fertilizer"`, `"ICT"`, `"Mining"`, `"Oil & Gas"`, `"Power"`, `"SEZ"`, `"Tourism"`, `"Transport"` |
| `cluster_id` | `2` |
| `country` | `"Nigeria"` |
| `fatal_flaw` *(optional)* | `true` / `false` |

Geometry can be a mix of **Point** (facilities, jetties, plants) and **LineString**
(roads, rail) in the same file — `cluster.html` renders both automatically, with
shapes/colors pulled from `assets/symbology.js`.

If your category or sector names differ from the table above (they probably will,
at least slightly), open `assets/symbology.js` and update `CATEGORY_COLORS` and the
`switch` statement in `sectorShapeSVG()` to match your real values exactly — matching
is case-sensitive and exact-string based.

Once `projects.geojson` is replaced, regenerate the overview file:

```bash
cd scripts && python3 build_clusters_geojson.py
```

## 2. Add cluster-level narrative content (PIM)

The project-level facts (name, category, sector, geometry) come from your shapefile
automatically. But things like sponsor, financing status, cost estimates, and linked
PIM documents live at the *cluster* level, not the project level, so they need to be
added separately. Two ways:

**Option A (recommended to start):** add a small narrative object per cluster in a
new `assets/pim.json` file (keyed by `cluster_id`), and have `cluster.html` fetch it
alongside `projects.geojson` to fill in a narrative section.

**Option B (once content is finalized):** duplicate `cluster.html` into a `/clusters/`
folder as one hand-written file per cluster and hardcode that cluster's narrative
content directly, while keeping the same project-map JavaScript block. Better once
PIM pages need embedded PDFs, photo galleries, or very different layouts per cluster.

## 3. Add your regional and country maps

- **Regional page** (`regional.html`): export each map from your ArcGIS Pro layout as
  PNG or JPG, drop the files in `assets/regional/`, then swap each placeholder
  `<div class="thumb">…</div>` for `<img src="assets/regional/yourfile.png" alt="...">`.
  Clicking the image on the live page opens it full-scale automatically — no extra
  setup needed.
- **Country pages** (`country.html?c=ghana`, etc.): edit `assets/countries.json` — update
  the `intro` text, and for each map either leave `note` as placeholder text or add an
  `"img": "assets/countries/ghana/population.png"` field to show the real image instead
  (also click-to-enlarge automatically). Put the exported image files under
  `assets/countries/<country-slug>/`. The cluster list at the bottom of each country
  page is generated automatically from `clusters.geojson` — no manual editing needed
  there.

## 4. Test it locally

Because the pages `fetch()` local JSON/GeoJSON files, opening `index.html` directly
via `file://` will fail in some browsers (CORS). Run a tiny local server instead —
from inside the `site/` folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

(If you have Node instead: `npx serve`.)

## 5. Deploy for free

**Option A — GitHub Pages (recommended):**
1. Create a free GitHub account if you don't have one, and a new repository.
2. Upload the contents of the `site/` folder to the repository (via GitHub's web
   upload, GitHub Desktop, or `git push`).
3. In the repo, go to **Settings > Pages**, set **Source** to your main branch and
   root folder, and save.
4. GitHub gives you a live URL like `https://yourusername.github.io/yourrepo/`
   within a minute or two.

**Option B — Netlify (drag-and-drop, no Git needed):**
1. Go to netlify.com, sign up free.
2. Drag the whole `site/` folder onto the "Deploy" area on your dashboard.
3. You get a live URL immediately; you can rename it or attach a custom domain
   for free.

Both are genuinely free for a site this size, with no ads and no usage limits you'd
realistically hit.

## Getting your GeoJSON out of ArcGIS Pro / QGIS

- **ArcGIS Pro**: use the **Features To JSON** geoprocessing tool, check "Format As
  GeoJSON," point it at your cluster point layer.
- **QGIS** (free alternative, useful if you want the `qgis2web` plugin later for
  auto-styling): right-click the layer in the Layers panel > Export > Save Features
  As... > Format: GeoJSON.
- After exporting, you can simplify/clean the file for free at **mapshaper.org**
  (drag and drop, no install).

## Notes on the visual design

Colors and type are pulled from the CPCS brand mark (navy, teal, coral accent) and
from the graduated-circle "number of projects" language already used in your source
map — that same dot motif shows up as a small recurring detail across the site
(next to page headers, in the logo mark) to tie everything together.

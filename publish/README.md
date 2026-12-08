# Stats / Change — Swiss glaciers since 1990

**Team:** Lou Blumenthal, Anushka Agarwal

An interactive visualisation of Swiss glacier measurements from 1990 until today. Each glacier is
drawn as a five-cornered web — mass balance, length change, area, ice thickness change and the
equilibrium line — which can be read either as the state in a single year (Stats) or as the change
between two years (Change). Up to five glaciers can be compared side by side, laid on top of each
other, or picked from the map; every measure can be opened as a picture view that translates the
numbers into everyday comparisons.

## Running it

The folder is static. Open `index.html` through a web server — dragging the folder onto a static
host works, and locally:

    cd publish
    python3 -m http.server 8080

Then open <http://localhost:8080>. Opening the file by double-clicking does not work, the browser
blocks the local font and script files.

## Sources and credits

**Data** — GLAMOS, Glacier Monitoring Switzerland (<https://glamos.ch>): glacier length change,
mass balance, area and equilibrium line of the Swiss glacier network.

**Library** — D3.js v7 by Mike Bostock (ISC licence), bundled in `assets/vendor/`, no CDN.

**Fonts** — Space Grotesk by Florian Karsten, IBM Plex Mono by IBM and Inter by Rasmus Andersson,
all under the SIL Open Font Licence 1.1, subset and bundled in `assets/fonts/`.

**Everything else** — layout, illustrations, snowflake patterns, icons and code by the team.

## What is inside

    index.html          the page
    404.html            error page in the same look
    preview.png         screenshot, 1200 × 630
    assets/css          three stylesheets
    assets/js           four scripts: timeline, app, map filter, intro
    assets/vendor       D3.js
    assets/fonts        seven subset web fonts
    assets/img          snow pattern, snowflakes, icons
    site.webmanifest    name, colours and icons for installing the page

All paths are relative, so the page also runs inside a subfolder of a domain.

# Afridi Tools

Free digital utility hub curated and maintained by **M Ilyas Afridi**.
Plain HTML/CSS/JS — no build step, no external CDN dependencies, fast on any connection.

## Structure

```
index.html                  Homepage: hero search, Trending, All Tools, Recently Added, Premium Resources
about.html / privacy.html / contact.html / 404.html
favicon.svg                 Brand mark (also inline in the header)
manifest.webmanifest        PWA-lite metadata
robots.txt / sitemap.xml    SEO
assets/css/style.css        All styling (mobile-first, accessible, one accent colour)
assets/js/tools-data.js     ← THE directory. All tools & resources live here.
assets/js/app.js            Search / filter / sort / detail view / built-in utilities
REQUIREMENTS.md             Original spec from Ilyas + CEO implementation decisions
```

## Add a tool (30 seconds)

Open `assets/js/tools-data.js`, copy any object in `TOOLS` (Afridi's tools + built-ins)
or `RESOURCES` (legitimate free/open-source software), and edit the fields:

- `id` — unique slug; detail page becomes `#/tool/<id>` automatically
- `name`, `description` (searchable), `category` (creates a filter chip automatically)
- `icon` — a key from the `ICONS` map at the top of `assets/js/app.js`
- `features[]`, `compatibility`, `status` (`Live` / `Beta`), `url` (official/verified only)
- `type` — `Web app` | `Downloadable` | `External service` | `Built-in utility`
- `popularity` (0–100, Popularity sort), `dateAdded` (`YYYY-MM-DD`, Newest sort + Recently Added),
  `trending: true` to appear in Trending
- Resources also need `os`, `license`, `version` (use "Latest stable" unless verified), `source`

No homepage redesign needed — search, filters, sorting, Trending and Recently Added
all update from the data. Never add pirated software or invented download links.

## Built-in utilities

Password Generator, Word Counter, Base64 Encoder/Decoder, JSON Formatter — implemented in
`app.js`, 100% client-side, no login, nothing leaves the device.

## Run locally

```bash
cd afridi-tools-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (free) + connect afriditools.xyz

1. Create a GitHub repo (e.g. `afridi-tools`) and push this folder.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: **Other**. No build command, output = root. Deploy.
3. In Vercel project → **Settings → Domains** → add `afriditools.xyz` and `www.afriditools.xyz`.
4. At NamesLink DNS for afriditools.xyz, add the records Vercel shows (typically):
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
   (Always copy the exact values Vercel displays for the project.)
5. Wait for DNS + automatic HTTPS, then verify https://afriditools.xyz loads.
6. Keep **auto-renew OFF** at NamesLink — renewal is ~$14.35/year and is not planned.

Future updates: edit files → push to GitHub → Vercel redeploys automatically.

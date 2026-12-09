# Md. Ariful Islam — Portfolio

Static portfolio site for GitHub Pages: https://arifislamgd.github.io/graphicsarif/

## What changed in the redesign
- `index.html` rebuilt (semantic HTML, SEO/Open Graph metadata, JSON-LD). No jQuery, Bootstrap, Owl, AOS or Font Awesome needed on this page.
- `css/portfolio.css` is the new design system. Brand colours live in `:root` at the top of the file
  (`--ink #000`, `--panel #181818`, `--amber #ffbd39`) and come from the original `css/style.css`.
- `js/portfolio.js` is ~150 lines of vanilla JS (menu, active nav, filter, preview dialog, scroll reveal).
- `images/web/` holds WebP versions of your real project images (sized for the web) plus the Open Graph cover and icons.
  Originals in `images/` are untouched.
- `single.html`, `blog-*.html`, `thankyou.html` and their old CSS/JS are unchanged and still work. All the
  `index.html#…-section` anchors they link to still exist.

## Run locally
    python3 -m http.server 8000      # then open http://localhost:8000
(or use the VS Code "Live Server" extension). Open via a server, not by double-clicking the file.

## Update content
- Add a project: copy one `<li class="work">` in the portfolio list, add a WebP in `images/web/`, set `data-cat`
  to one of: branding, identity, print, book, ads, social, packaging, photo.
- Replace the "Packaging projects coming soon" card once you have packaging images.

## Deploy
    git add . && git commit -m "Redesign portfolio" && git push origin main
GitHub Pages rebuilds automatically (Settings → Pages shows the branch/folder in use; no change needed).
All paths are relative, so it works under `/graphicsarif/`.

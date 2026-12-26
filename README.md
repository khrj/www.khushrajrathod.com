# Khushraj Rathod

[www.khushrajrathod.com](https://www.khushrajrathod.com/) is a single static page. Open `index.html` to preview edits directly. All fonts, icons and images are local.

## Local preview and deployment

Vercel runs `node build.mjs` and serves `dist/`. The build uses the Node.js standard library. To preview that exact output with Node.js 20+ and Python 3, run

~~~sh
node build.mjs
python -m http.server 8000 --bind 127.0.0.1 --directory dist
~~~

Open [the local preview](http://127.0.0.1:8000/). The build recreates `dist/` each time. The WebFinger and host-meta redirects live in `vercel.json`.

## Updates

- Edit `index.html` for the introduction, dates, links, competition coverage and workshops. Update the incoming Stripe role when the internship starts.
- Replace the root `Resume.pdf` to update both résumé links. This PDF is public when deployed. Check its contact details before publishing.
- Keep the Hack Club links in the footer aligned with the nearest live neighbors in the [webring directory](https://webring.hackclub.com/).
- Edit `style.css` for layout and typography. The navigation and badge interactions live in `site.js`. The content and résumé stay accessible with JavaScript disabled.
- Keep the source files, assets, `PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/` and `.impeccable/design.json` in version control. The production build excludes design notes and image provenance files.

## Assets

The portrait comes from the original site. The lanyard and commemorative medal are custom Blender renders. The medal uses the personal site emblem. GitHub and LinkedIn marks come from [Simple Icons](https://simpleicons.org/). The experience list uses the [DaSH Lab icon](https://www.dashlab.in/thumbs/dashlab_logo_white_bg.png?v=1), [Hack Club’s square icon](https://assets.hackclub.com/icon-square.svg) and two original role icons. Manrope and Caveat are distributed with their open font licenses in `assets/fonts/`.

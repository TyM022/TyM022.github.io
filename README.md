# Tyler N. Miller — E-Portfolio

A static personal portfolio built with plain HTML, CSS, and JavaScript. No build step, no dependencies.

## Files

```
index.html                     the whole page
css/styles.css                 all styling
js/main.js                     accordion, scroll-spy, filters, copy-to-clipboard
images/tyler-pitt-sign.jpg     hero portrait
images/cathedral-of-learning.jpg
images/pitt-panther.jpg
resume.pdf                     linked from the hero button
```

## Publishing to GitHub Pages

1. Create a repository named `TyM022.github.io`. That exact name serves the site at
   `https://TyM022.github.io` with no subfolder in the URL.
2. Upload every file and folder in this directory to the repository root. Keep the folder
   structure intact, since the HTML points at `css/`, `js/`, and `images/` by relative path.
3. Go to **Settings → Pages**, set Source to *Deploy from a branch*, branch `main`, folder `/ (root)`, and save.
4. The site is live in roughly one minute.

To work on it locally, open `index.html` in a browser, or run `python3 -m http.server` in this
directory and visit `http://localhost:8000`.

## Updating content

- **Resume:** replace `resume.pdf` with the newer file, keeping the same filename.
- **Projects:** each one is an `<li class="project">` block in `index.html`. Copy an existing block
  and edit the heading, date, tech line, bullets, and links.
- **Skills:** each `<li>` in the skills list carries a `data-cat` of `lang`, `web`, `data`, or
  `tools`, which is what the filter buttons match on.
- **Colors:** the palette lives in the `:root` block at the top of `css/styles.css`. `--gold` and
  `--blue` are sampled from the Cathedral of Learning print and match Pitt's brand values.

## Notes

- Dark mode is handled through `prefers-color-scheme`; the gold and blue brand fields stay fixed
  in both modes, and the reading surfaces invert.
- Motion respects `prefers-reduced-motion`.
- The Cathedral of Learning illustration came from an outside source. Swap in your own photo or a
  properly licensed image before relying on this page professionally.

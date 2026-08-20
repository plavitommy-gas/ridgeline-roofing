# Ridgeline Roofing Expert Ltd

Single page marketing site for Ridgeline Roofing Expert Ltd, a roofing
contractor covering Edinburgh, the Lothians and the Borders.

Static HTML, CSS and vanilla JavaScript. No build step and no dependencies.
Open `index.html` in a browser, or serve the folder with any static server.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site, six sections |
| `styles.css` | All styles, brand tokens in `:root` |
| `main.js` | Nav drawer, scroll reveals, before/after sliders, quote wizard |
| `images/reference/` | Job photos pulled from the client's previous site |

## Brand

- Gold `#d3a12a`, near black `#151515`, warm paper `#faf4eb`
- Archivo, with Fraunces italic for display accents

## Before it goes live

1. **Replace the before/after images.** The two sliders currently use
   unrelated roofs as placeholders. They need matched pairs of the same roof
   from the same angle. Showing unrelated roofs would misrepresent the work.
2. **Write `privacy.html`.** The footer links to it and the file does not
   exist. Required under UK GDPR before the form collects personal data.
3. **Replace the photos.** Everything in `images/reference/` is 460x320 or
   smaller, taken from the old WordPress site. The hero in particular needs a
   wide, high resolution shot.
4. **Connect the form.** `ENDPOINT` at the top of `main.js` is empty. Until it
   is set, the form shows a "not connected" message instead of submitting.
5. **Replace the logo.** `images/reference/logos.png` is a 4.8 KB raster file.
   A vector original is needed.

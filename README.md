# RaydeRoyal Agro. Solutions Ltd - Website

A simple website with no build tools. Open `index.html` in a browser to see it.

## Files

| File / folder | What it does |
|---|---|
| `index.html` | The **words and structure** of the page (headline, services, contact details). |
| `style.css`  | How it **looks**: colours, fonts, spacing, layout, phone layout. |
| `script.js`  | How it **behaves**: mobile menu, hero slideshow, fade-in on scroll, contact form to WhatsApp. |
| `images/`    | All the photos and the logo (`mark.jpg`). |

**Keep all four together in the same place when you upload.** If `style.css`, `script.js`
or the `images` folder is missing, the site will look broken.

## How to deploy

Upload `index.html`, `style.css`, `script.js` and the `images` folder to the root of your
hosting (Netlify, Vercel, GitHub Pages, cPanel `public_html`, etc.).

## Common changes

**Change a phone number**
Use Find & Replace (Ctrl+H in VS Code) across the project:
- `08033951965` and `08034419010` are the numbers shown and used in `tel:` links.
- `2348033951965` is the WhatsApp number (234 + number without the first 0). It appears in
  `index.html` (WhatsApp links) and once at the top of `script.js`.

**Change text** (headline, descriptions, services)
Open `index.html`, press Ctrl+F and search for the words. Each section starts with a comment
such as `<!-- ABOUT -->`.

**Change a photo**
Replace the file in `images/` with your new photo using the **same file name**.
Example: save your new hero photo as `rooster.jpg`.

| File | Where it appears |
|---|---|
| `rooster.jpg`, `coloured.jpg`, `broilers.jpg`, `dressed.jpg`, `sitting.jpg` | Hero slideshow (`dressed.jpg` is also in the gallery) |
| `about.jpg` | About section |
| `prod.jpg`, `feeder.jpg`, `chicks.jpg`, `layers.jpg`, `feedmix.jpg`, `bananas.jpg`, `setup.jpg` | Services cards (`chicks.jpg` also in gallery) |
| `feeder.jpg`, `setup.jpg`, `incub.jpg`, `lamp.jpg`, `crate1.jpg`, `crate2.jpg` | Poultry Inputs photo strip |
| `g1.jpg` - `g4.jpg` | Gallery |
| `mark.jpg` | Logo in the menu bar |

**Change colours or fonts**
Open `style.css`. Section 2, at the top, lists every colour with a note on where it is used.

**Change how long the hero is, or the slideshow speed**
- Hero height: in `style.css`, find `.hero{` and change `min-height:640px`.
- Slide speed: in `script.js`, change `SLIDE_SECONDS` (default 5).

**Add or remove a hero slide**
In `index.html`, inside the HERO section, copy or delete one `<div class="slide img" ...>` line.
Add the matching photo name in the list at the top of `style.css` (section 1). The dots update
automatically.

## Notes
- The contact form has no server. It opens WhatsApp with the customer's message ready to send.
- Fonts (Lora and Nunito Sans) load from Google Fonts, so they need an internet connection.
- Don't rename the `images` folder or the photo files unless you also update the names in
  `style.css`.

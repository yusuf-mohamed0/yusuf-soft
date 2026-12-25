# Yusuf Soft

The website, brand and working tools of Yusuf Soft, a software studio in Cairo.

| Folder | What it holds |
| --- | --- |
| `docs/` | The finished website, in English only (old `/ar/` addresses open the English page). Generated, so do not edit it by hand. |
| `src/` | Everything the website is made from. Projects are in `src/clients.mjs`, other words in `src/content.mjs`, `src/pages.mjs` and `src/build.mjs`. |
| `brand/` | Logo files, the original portrait, share images, business card and the [brand guide](brand/GUIDE.md). |
| `company/` | The studio, a browser tool for proposals, agreements, invoices, handover checklists and the welcome pack. The company handbook is kept privately, outside this repository. |

## Commands

```
npm install
npm start          serve the site at http://localhost:4173 and the studio at /company/studio/
npm run build      write the site to docs/
npm test           build, then check every page, the street, the try page, the samples, the brief form, the studio and the invoice maths
node src/test.mjs 1/3   one third of the checks without building; run 1/3, 2/3 and 3/3 side by side to finish sooner
npm run social     remake share images and the business card
```

`npm test`, `npm run social` and the screenshots use an installed copy of Google Chrome.

The drawing and logo are generated too: `python src/brand.py` (logo), `python src/art.py` and `python src/pieces.py` (portrait pieces). They need `numpy`, `scipy`, `pillow`, `opencv-python`, `fonttools` and `uharfbuzz`.

## The street

Every project is a building the visitor can walk into. To add one, put its screenshots in `src/shots/` as `<id>-1.webp` and `<id>-2.webp` (1200 by 750) and `<id>-m.webp` (390 by 844), then add an entry to `src/clients.mjs`, a place in `ORDER` there (strongest work first), two ideas in `src/ideas.mjs` and a drawing in `src/scenery.json`. The building, its page, the next-door link, the directory and the sitemap follow from that entry. Write only what can be seen on the live site.

| Page | What the visitor does | Files |
| --- | --- | --- |
| The street | walks past the projects from morning to night, then builds on the empty plot | `street.mjs`, `street.js` |
| A project | goes through the site as its customer, one scene at a time | `pages.mjs`, `demos.js` |
| Inside a project | browses the client's website without leaving ours, plays "find it", collects ideas in a bag | `tour.mjs`, `tour.js`, `bag.js` |
| Get a price | builds an estimate and sends it by email, or saves it as a picture or PDF | `quote.mjs`, `quote.js`, `prices.mjs` |
| Try your site | sees a first version with their name, kind, colour and language, and can share the link | `maker.js` |
| Services | uses a small working sample of each service | `pages.mjs`, `demos.js` |
| Check your site | answers ten questions and leaves with a list in order of urgency | `pages.mjs`, `demos.js` |

The last three can pass their result to **Start a project** in the same browser tab.

### Drawings

Buildings, rooms, street objects and small icons are drawn on this computer in the ink of the portrait.

1. Describe the drawing in `src/scenery.json` and run `python src/scenery.py <name>`. Add `--seed 8` for another take, then write the chosen seed in the file.
2. Run `python src/cut.py`. It keeps only brand colours, cuts the paper away and measures where the shop window, sign and door are.

### Client websites inside our page

`node src/record.mjs <folder> 1/1 <id>` records the main pages of a website, then `python src/tours.py <folder>` prepares them. Websites that allow it (`LIVE` in `src/tour.mjs`) can also run live in the same window.

### Prices

Every number on the price page is in `src/prices.mjs`. They are ranges, and the page says the final price is the written one.

### Pointer, presses and copying

The pointer is the visitor's own and nothing moves under it or at a press; a colour or an underline shows what can be pressed. `src/touch.js` stops pictures and text from being copied by hand. No website can fully prevent copying: whatever a browser shows can be saved by someone who knows how.

## How the pieces connect

1. A visitor gets a price or answers the questions on **Start a project**, and sends or copies the result. Nothing is sent automatically.
2. The brief ends with a reference code. Paste the whole message into the studio and it becomes a project.
3. The studio turns the project into a proposal, an agreement, numbered invoices and a handover checklist, in Arabic or English.
4. When the client signs, **كتيّب الترحيب** makes their welcome pack: a twenty-page booklet and the designed email that carries it (`company/studio/pack.js`, `pack.css`). Save the PDF, copy the email, paste it into a new message and attach the booklet. Its terms repeat the agreement in `app.js`, so change both together.

Every designed email is made by `src/mail.js`. The build copies it into `backend/booking/Code.gs`.

Studio data stays in the browser it was typed into. Use **احفظ نسخة** to back it up, and keep that file out of this public repository.

## Contact details

The site's address is `site.url` in `src/content.mjs` and nowhere else. To move: change it, run `npm run build`, publish `docs/` at the new address, then publish the output of `node src/move.mjs <empty folder>` at the old one so shared links keep working.

`site.email` and `site.phone` in `src/content.mjs` are used in the footer, the closing sections and the start page. If the number changes, also change the readable version in the footer in `src/build.mjs`.

## Credits

[three.js](https://threejs.org) (MIT). Archivo and Alexandria typefaces (SIL Open Font License). The photos on the try page were generated for this project and show no real business. Project screenshots belong to their owners.

# Yusuf Soft

The website, brand and working tools of Yusuf Soft, a software studio in Cairo.

| Folder | What it holds |
| --- | --- |
| `docs/` | The finished website, English at `/` and Arabic at `/ar/`. Generated, so do not edit it by hand. |
| `src/` | Everything the website is made from. Projects are in `src/clients.mjs`, other words in `src/content.mjs`, `src/pages.mjs` and `src/build.mjs`. |
| `brand/` | Logo files, the original portrait, share images, business card and the [brand guide](brand/GUIDE.md). |
| `company/` | The studio, a browser tool for proposals, agreements, invoices and handover checklists. The company handbook is kept privately, outside this repository. |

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

Every project is a building the visitor can walk into. To add one, put its screenshots in `src/shots/` as `<id>-1.webp` and `<id>-2.webp` (1200 by 750) and `<id>-m.webp` (390 by 844), then add an entry to `src/clients.mjs`. The building, its page, the next-door link, the directory and the sitemap follow from that entry. Write only what can be seen on the live site.

| Page | What the visitor does | Files |
| --- | --- | --- |
| The street | walks past the projects from morning to night, then builds on the empty plot | `street.mjs`, `street.js` |
| A project | goes through the site as its customer, one scene at a time | `pages.mjs`, `demos.js` |
| Try your site | sees a first version with their name, kind, colour and language, and can share the link | `maker.js` |
| Services | uses a small working sample of each service | `pages.mjs`, `demos.js` |
| Check your site | answers ten questions and leaves with a list in order of urgency | `pages.mjs`, `demos.js` |

The last three can pass their result to **Start a project** in the same browser tab.

## How the pieces connect

1. A visitor answers the questions on **Start a project** and copies the brief. Nothing is sent automatically.
2. The brief ends with a reference code. Paste the whole message into the studio and it becomes a project.
3. The studio turns the project into a proposal, an agreement, numbered invoices and a handover checklist, in Arabic or English.

Studio data stays in the browser it was typed into. Use **احفظ نسخة** to back it up, and keep that file out of this public repository.

## Contact details

`site.email` and `site.whatsapp` in `src/content.mjs` are empty. Fill them in and run `npm run build` to add "Send by email" and "Send on WhatsApp" to the start page. Until then it offers LinkedIn.

## Credits

[three.js](https://threejs.org) (MIT). Archivo and Alexandria typefaces (SIL Open Font License). The photos on the try page were generated for this project and show no real business. Project screenshots belong to their owners.

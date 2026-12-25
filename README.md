# Yusuf Soft

The website, brand and working tools of Yusuf Soft, a software studio in Cairo.

| Folder | What it holds |
| --- | --- |
| `docs/` | The finished website, English at `/` and Arabic at `/ar/`. Generated, so do not edit it by hand. |
| `src/` | Everything the website is made from. Words are in `src/content.mjs` and `src/build.mjs`. |
| `brand/` | Logo files, the original portrait, share images, business card and the [brand guide](brand/GUIDE.md). |
| `company/` | The studio, a browser tool for proposals, agreements, invoices and handover checklists. The company handbook is kept privately, outside this repository. |

## Commands

```
npm install
npm start          serve the site at http://localhost:4173 and the studio at /company/studio/
npm run build      write the site to docs/
npm test           build, then check every page, the brief form, the studio and the invoice maths
npm run social     remake share images and the business card
```

`npm test`, `npm run social` and the screenshots use an installed copy of Google Chrome.

The drawing and logo are generated too: `python src/brand.py` (logo), `python src/art.py` and `python src/pieces.py` (portrait pieces). They need `numpy`, `scipy`, `pillow`, `opencv-python`, `fonttools` and `uharfbuzz`.

## How the pieces connect

1. A visitor answers the questions on **Start a project** and copies the brief. Nothing is sent automatically.
2. The brief ends with a reference code. Paste the whole message into the studio and it becomes a project.
3. The studio turns the project into a proposal, an agreement, numbered invoices and a handover checklist, in Arabic or English.

Studio data stays in the browser it was typed into. Use **احفظ نسخة** to back it up, and keep that file out of this public repository.

## Contact details

`site.email` and `site.whatsapp` in `src/content.mjs` are empty. Fill them in and run `npm run build` to add "Send by email" and "Send on WhatsApp" to the start page. Until then it offers LinkedIn.

## Credits

[three.js](https://threejs.org) (MIT). Archivo and Alexandria typefaces (SIL Open Font License).

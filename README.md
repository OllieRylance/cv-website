# cv-website

A personal website that shows your CV, and can turn it into a PDF.

**Status:** unfinished. It builds and runs. I tested it in December 2026, apart from making the PDF.

## What it does

| Page | What it does |
|---|---|
| Home | A short welcome |
| About | Shows the whole CV. You can hide any part of it, or switch to a shorter version. |
| CV Builder | You pick what to include, and it makes a CV file to download |

All the details come from one file, so you only change them in one place.

## How it's built

TypeScript, with `Next.js` and `React` for the pages and `Tailwind CSS` for how they look. The CV Builder writes the CV in LaTeX, which is a way of laying out documents with code.

| File or folder | What it does |
|---|---|
| `data/about.ts` | Everything in the CV |
| `pages/` | The pages |
| `components/IDTreeRenderer.tsx` | The list of tick boxes for hiding things |
| `__tests__/` | Checks that every ID in the CV is different |

## How to run it

You need Node.js.

```
npm install
npm run dev
```

Then open `http://localhost:3000`. To run the test, use `npx jest`.

## Notes to self

- The person in `data/about.ts` is made up. Change it to use the site for real.
- Every part of the CV needs its own ID, or the tick boxes get mixed up.
- "Download PDF" sends the CV to a website called latexonline.cc. It only works for short CVs. For a long one, use "Download .tex" and make the PDF yourself.
- The pictures in `public/images/` are blank placeholders.

# Beijing · AI Inference Internship Targets

A curated list of target companies for **Teodor Melega**'s summer internship search in Beijing.

## How to open
Just open `index.html` in a browser (no server, no network required).

## How "5 per day" works
- Data lives in `data.js` (`window.COMPANY_DATA`, ordered).
- Starting from `COMPANY_META.startDate`, the page **unlocks 5 companies per day** (Day 1 shows the first 5, Day 2 shows the first 10, …). Future days show a 🔒 "Coming soon" placeholder.
- A daily scheduled task appends **5 new companies** to `data.js`, so the list keeps growing.

## Each card includes
Company goal · Founders / key executives (public contact info) · Fit with your resume · Why recommended · Source links.

## Field reference (keep consistent when adding)
`name_en` / `name_zh` / `city` / `founded_year` / `category` / `founders[]` (name, title, contact, contact_note) / `goal` / `alignment` / `fit_reasons[]` / `reasoning` / `sources[]`

> Note: founder contact info only lists **publicly verifiable** channels (official emails, public LinkedIn, recruiting emails, etc.) — never fabricated personal emails.

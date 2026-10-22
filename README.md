# Hilux — Built for your Shujaa journey

An independent interactive campaign concept by Korava Group, a marketing experience studio.

It shows how a focused digital experience could connect the Hilux campaign story with vehicle discovery, a practical fuel estimate, and official CFAO Mobility Kenya enquiry pages.

CFAO Mobility Kenya has not commissioned or approved this prototype. It is not an official CFAO or Toyota website, and it does not imply a partnership or endorsement.

## Customer journey

1. A cinematic opening with the Hilux as the visual hero.
2. Four use cases — Agriculture, Construction & Trade, Business & Distribution, and General Utility — arranged on a curve. Choosing one changes the scene and the supporting story. Choosing it again returns to the opening scene.
3. Published Hilux grades, with the figures transcribed from CFAO and gaps marked as not published.
4. An illustrative fuel-cost estimate. It is fuel only, not the cost of ownership.
5. Ownership context and links that leave this concept and open CFAO’s own pages.

## Technology

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP for the opening animation and section transitions

No environment variables are required. Do not add API keys, tokens, or private configuration to the repository.

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

Type-check with `npx tsc --noEmit`. There is no automated test script in this project. The fuel formula lives in `src/lib/fuelCost.ts`.

## Production build

```bash
npm run build
npm start
```

The app is a standard Next.js project and can be deployed from this directory. No production secrets are used.

## How the fuel estimate works

The visitor enters three estimates:

- monthly distance, in kilometres
- fuel consumption, in litres per 100 kilometres
- fuel price, in Kenyan shillings per litre

```text
monthly fuel cost = (monthly distance ÷ 100) × litres per 100 km × price per litre
annual fuel cost  = monthly fuel cost × 12
```

Empty fields, values below zero, and values above the illustration limits are rejected. The limits are 20,000 km, 40 L/100 km, and 2,000 KES per litre.

The prefilled 1,200 km, 8.5 L/100 km, and 180 KES are illustrative assumptions. They are not a Hilux specification and not a live pump price. With those assumptions the result is 102 litres, KES 18,360 a month, and KES 220,320 a year.

The result is an estimate of fuel expenditure from the entered figures. It is not a promise of real-world consumption, a saving, or a total ownership cost.

## Vehicle information

Published grades live in `src/data/hilux.ts`. They were transcribed from the [CFAO Mobility Kenya Hilux page](https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/). That page is a partial list, not a full catalogue. Where a figure was not published, the interface says “Not published”. The 4x4 Double Cab entry publishes both 8.5 L/100 km and 12.5 km/L. Those figures do not agree, so both are shown.

## Imagery

Files in `public/images` are concept illustrations for this prototype. They are not official Toyota or CFAO photographs, and they are not an exact record of a published configuration. Do not present them as licensed campaign photography.

The opening mark is the Korava name, set in type. It is not the Toyota logo.

## Enquiry paths

These links were checked against CFAO’s public site:

- Request a Quote opens the CFAO contact page. A Hilux-only quotation form was not published there.
- Book a Test Drive opens the CFAO test-drive page.
- Explore the Official Hilux opens the CFAO Hilux page.
- Ownership links open the CFAO FAQ, the Hilux Owners Club site, and the CFAO book-a-service page.

This prototype does not submit an enquiry and does not open WhatsApp. A CFAO WhatsApp number has not been authorised for this concept.

## Limitations

- Grades and figures come from CFAO pages reviewed for this prototype. Stock, specifications, and prices can change, and prices are not shown.
- No payload, towing, financing, interest rate, or fuel-saving claim is made.
- Hilux Owners Club offers are not listed. Terms can change and have to be confirmed with CFAO.
- Use-case scenes do not assign a grade. CFAO does not publish which grade fits Agriculture, Construction & Trade, Business & Distribution, or General Utility.
- Accessory information is not presented as an official options list.

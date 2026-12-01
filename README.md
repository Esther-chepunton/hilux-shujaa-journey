# Hilux — Built for your Shujaa journey

An interactive automotive campaign concept by Korava Group, a marketing experience studio. It shows how the Hilux could be marketed online: a story first, then the facts, then a clear next step.

**Live site: [hilux-shujaa-journey.vercel.app](https://hilux-shujaa-journey.vercel.app)**

> Independent concept work by Korava Group. Not commissioned by, or affiliated with, any manufacturer or seller.

## The experience

1. **Arrival.** Dawn breaks over a dirt road. The truck drives up it towards you in its own dust, settles on its suspension, and "THE SHUJAA" stamps in letter by letter. Scrolling away, it keeps coming and passes the camera.
2. **Four roads. One truck.** A pinned, sideways drive across four regions: Agriculture, Construction & Trade, Business & Distribution, and General Utility. The truck holds the middle of the frame while the country rolls past; each road arrives with its own load, story and line. Dust thickens with scroll speed. The chips jump straight to a road.
3. **Pick your Hilux.** Five published grades. A wall of dust blows across the stage and the new grade is standing there when it clears; power, torque, engine size and drive count to the new figures. Full specifications and a side-by-side table open in a dialog.
4. **What will the diesel cost?** Three sliders, one instant answer, and a truck that drives along a road marked in kilometres to your distance. Fuel only.
5. **Wherever you're going.** Golden hour, the truck rolls up and stops, and two next steps. In this concept they open a notice explaining how they would hand over to a quotation and a test-drive booking.

On phones the roads stack instead of pinning. With reduced motion everything is shown in its final state.

## Technology

- Next.js 16 (App Router), React 19, TypeScript
- GSAP 3 with ScrollTrigger: one pinned section (the horizontal drive), `containerAnimation` for the scene parallax, timelines for the arrival, the grade swap and the finale
- A small canvas particle system for the dust (`src/components/DustField.tsx`), driven by a live "power" value each section controls
- Anton and Barlow / Barlow Condensed via `next/font`

No environment variables are required. Do not add API keys, tokens, or private configuration to the repository.

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

Type-check with `npx tsc --noEmit`. The fuel formula lives in `src/lib/fuelCost.ts`; journey copy in `src/data/shujaaHero.ts`; grades in `src/data/hilux.ts`.

## How the fuel estimate works

The visitor sets three sliders: monthly distance (100–5,000 km), fuel consumption (5–20 L/100 km) and diesel price (100–300 KES per litre).

```text
monthly fuel cost = (monthly distance ÷ 100) × litres per 100 km × price per litre
annual fuel cost  = monthly fuel cost × 12
```

The sliders start at 1,200 km, 8.5 L/100 km and 180 KES, illustrative assumptions rather than a Hilux specification or a live pump price. With them the result is 102 litres, KES 18,360 a month and KES 220,320 a year.

## Vehicle information

Grades live in `src/data/hilux.ts`, taken from published Kenyan-market figures reviewed in October 2026. The list is partial. Where a figure was not published, the interface says "Not published". The 4x4 Double Cab entry publishes both 8.5 L/100 km and 12.5 km/L; those figures do not agree, so both are shown.

## Imagery

Files in `public/images` are concept illustrations for this prototype, not licensed campaign photography and not an exact record of a published configuration. The opening mark is the Korava name, set in type.

## Limitations

- Specifications and availability can change, and prices are not shown.
- No payload, towing, financing, interest rate, or fuel-saving claim is made.
- Use-case scenes do not assign a grade; no published source says which grade fits each kind of work.
- This prototype does not submit an enquiry, open a chat, or collect personal information.

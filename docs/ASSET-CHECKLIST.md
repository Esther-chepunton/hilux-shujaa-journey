# Image checklist

The opening and grade portraits in `public/images` are concept illustrations already used by the page. They are not official Toyota or CFAO photographs. The keys below remain placeholders in `src/data/assets.ts` until a licensed file replaces them. Do not describe the current illustrations as a confirmed configuration.

Do not use an image unless its licence covers this concept. Do not hotlink CFAO or Toyota assets.

| Key | File to add | Ratio | What the photograph needs to show |
| --- | --- | --- | --- |
| `hero` | `public/images/hero.webp` | 16:9 | Hilux dominant in frame, with open space on the left for the headline. Kenyan light is appropriate. Not an official campaign still unless that use is licensed. |
| `businessAgriculture` | `public/images/agriculture.webp` | 3:2 | Hilux near fields or a farm track. Do not show a load that implies a verified payload. |
| `businessConstruction` | `public/images/construction.webp` | 3:2 | Hilux at a worksite or with trade tools. Do not imply a certified carrying capacity. |
| `businessDistribution` | `public/images/distribution.webp` | 3:2 | Hilux on a delivery or town-to-town route. No invented livery. |
| `businessUtility` | `public/images/utility.webp` | 3:2 | Mixed everyday use, people and goods, without a stated load rating. |
| `vehicle28` | `public/images/hilux-28.webp` | 16:9 | Three-quarter view of the Hilux 2.8L grade on a neutral ground. |
| `vehicleGrs` | `public/images/grs-v2.webp` | 16:9 | GRS Hilux V2 only. Do not label another grade as GRS. |
| `vehicle2x4` | `public/images/hilux-2x4.webp` | 16:9 | Hilux 2x4 grade, with cab and wheels consistent with that grade. |
| `vehicleSingleCab` | `public/images/single-cab.webp` | 16:9 | Single Cab body, visibly distinct from the Double Cab. |
| `vehicleDoubleCab` | `public/images/double-cab.webp` | 16:9 | Double Cab, four-door body. |
| `accessoryCanopy` | `public/images/canopy.webp` | 4:3 | Canopy study. The interface already says this is not a confirmed official option. |
| `accessoryBedLiner` | `public/images/bed-liner.webp` | 4:3 | Bed-liner study. Not a confirmed part. |
| `accessoryTowBar` | `public/images/tow-bar.webp` | 4:3 | Tow-bar study. Do not add a towing-capacity caption. |
| `ownership` | `public/images/ownership.webp` | 4:5 | A quieter portrait of living with the vehicle: service, travel, or a parked Hilux. No promotional offer in the frame. |
| `backgroundEnquire` | `public/images/enquire.webp` | 16:9 | Optional closing background. Until `src` is set, that section stays a solid dark field so a large image does not block the first view. |

Suggested format: WebP or AVIF, longest side around the pixel size already stored on the asset (1600, 1200, or the portrait equivalent). The hero can be marked for priority loading in `Hero`; other frames load as the page reaches them.

The Korava mark is still a wordmark. A logo file is separate from this list: set `logoSrc` in `src/data/site.ts`.

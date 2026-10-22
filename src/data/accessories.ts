import type { AssetKey } from "@/data/assets";

export type IllustrativeAccessory = {
  id: string;
  label: string;
  body: string;
  assetKey: AssetKey;
};

export const accessoryDisclaimer =
  "These are concept illustrations for the prototype. They are not confirmed CFAO or Toyota options, they have no price, and they do not state fitment for any grade.";

export const accessories: IllustrativeAccessory[] = [
  {
    id: "canopy",
    label: "Canopy",
    body: "A covered bed, shown only as a visual study. Confirm any canopy, including whether it is offered, before treating it as available.",
    assetKey: "accessoryCanopy",
  },
  {
    id: "bed-liner",
    label: "Bed liner",
    body: "A liner in the bed, shown only as a visual study. This prototype does not confirm a part number or a supplier.",
    assetKey: "accessoryBedLiner",
  },
  {
    id: "tow-bar",
    label: "Tow bar",
    body: "A tow bar, shown only as a visual study. No towing capacity is stated, and none should be inferred from the illustration.",
    assetKey: "accessoryTowBar",
  },
];

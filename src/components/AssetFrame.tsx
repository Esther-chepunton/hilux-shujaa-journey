import type { AssetKey } from "@/data/assets";
import { assets } from "@/data/assets";
import { cx } from "@/lib/cx";
import Image from "next/image";

function ratioLabel(width: number, height: number) {
  const divisor = greatestDivisor(width, height);
  return `${width / divisor}:${height / divisor}`;
}

function greatestDivisor(a: number, b: number): number {
  return b === 0 ? a : greatestDivisor(b, a % b);
}

function PickupMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 90"
      className="w-[min(70%,18rem)] stroke-current"
      fill="none"
    >
      <path
        d="M18 62h28l14-22h46l10 10h38l16-18h42l14 18h36"
        strokeWidth="1.4"
      />
      <path d="M18 62h244" strokeWidth="1.4" />
      <circle cx="78" cy="62" r="10" strokeWidth="1.4" />
      <circle cx="198" cy="62" r="10" strokeWidth="1.4" />
      <path d="M112 40v22M168 32v30" strokeWidth="1.2" />
    </svg>
  );
}

export function AssetFrame({
  assetKey,
  tone = "dark",
  fit = "intrinsic",
  priority = false,
  sizes,
}: {
  assetKey: AssetKey;
  tone?: "dark" | "light";
  fit?: "intrinsic" | "cover";
  priority?: boolean;
  sizes: string;
}) {
  const asset = assets[assetKey];
  const covering = fit === "cover";

  return (
    <figure
      className={cx(
        "asset-frame",
        tone === "light" && "asset-frame-light",
        covering && "absolute inset-0",
      )}
      style={covering ? undefined : { aspectRatio: `${asset.width} / ${asset.height}` }}
    >
      {asset.src ? (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className={cx("asset-placeholder", covering && "asset-placeholder-cover")}>
          <PickupMark />
          <p>
            <span className="type-label">Placeholder</span>
            <span className="mt-2 block font-display text-2xl leading-none">{asset.label}</span>
            <span className="mt-2 block text-xs tracking-[0.16em] uppercase">
              {ratioLabel(asset.width, asset.height)}
            </span>
          </p>
        </div>
      )}
      <figcaption className="sr-only">
        {asset.src
          ? asset.alt
          : `${asset.alt} Shown as a ${ratioLabel(asset.width, asset.height)} placeholder until a licensed photograph is added.`}
      </figcaption>
    </figure>
  );
}

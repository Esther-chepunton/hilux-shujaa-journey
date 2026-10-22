import { logoSrc, site } from "@/data/site";
import Image from "next/image";

export function Wordmark() {
  if (logoSrc) {
    return (
      <Image
        src={logoSrc}
        alt={site.studio}
        width={132}
        height={36}
        className="h-8 w-auto"
      />
    );
  }

  return (
    <span className="font-display text-[1.7rem] leading-none tracking-tight">
      {site.wordmark}
      <span className="ml-2 align-middle font-sans text-[0.62rem] font-medium tracking-[0.22em] text-paper/60 uppercase">
        Group
      </span>
    </span>
  );
}

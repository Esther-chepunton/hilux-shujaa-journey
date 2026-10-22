"use client";

import { track } from "@/lib/analytics";
import { useEffect } from "react";

let recorded = false;

export function CampaignBeacon() {
  useEffect(() => {
    if (recorded) return;
    recorded = true;
    track({ name: "campaign_view", section: "discover" });
  }, []);

  return null;
}

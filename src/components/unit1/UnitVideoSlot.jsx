"use client";

import { useState } from "react";
import { UNIT1_VIDEOS } from "@/content/unit1Videos";

// Shows the video set for this slot in unit1Videos.js, or the fallback card when the slot is empty or the
// file does not load.
export default function UnitVideoSlot({ slotId, title, fallback }) {
  const [failed, setFailed] = useState(false);
  const src = UNIT1_VIDEOS[slotId];

  if (!src || failed) return fallback;

  return (
    <video
      controls
      preload="metadata"
      playsInline
      src={src}
      aria-label={title}
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-xl bg-slate-900"
    />
  );
}

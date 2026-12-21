"use client";

import { useState } from "react";
import { UNIT_VIDEOS } from "@/content/unitVideos";

// Shows the video set for this slot in unitVideos.js, or the fallback card when the slot is empty or the
// file does not load.
export default function VideoSlot({ slotId, title, fallback }) {
  const [failed, setFailed] = useState(false);
  const src = UNIT_VIDEOS[slotId];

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

"use client";

import { useSyncExternalStore } from "react";
import { isPaused, setPaused, subscribe } from "@/lib/motion";

// Hidden under reduced motion, where nothing is moving on its own.
export default function MotionToggle() {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      className="cursor-pointer py-2 text-link hover:underline motion-reduce:hidden"
    >
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}

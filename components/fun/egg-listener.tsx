"use client";

import { useCallback } from "react";
import { EGG_IDS, markFound, useKonamiCode } from "@/lib/fun/eggs";

/** Global Konami listener — mounted once in root layout. */
export function EggListener() {
  const fire = useCallback(() => {
    const isNew = markFound(EGG_IDS.konami);
    void Promise.all([
      import("@/lib/fun/sound"),
      import("@/lib/fun/celebrate"),
      import("@/lib/toast"),
    ]).then(([sound, celebrate, toast]) => {
      sound.playPerfect();
      void celebrate.celebrateEggRain();
      toast.notify(
        "success",
        isNew ? "Konami found! Confetti rain unlocked." : "Konami again? Classic.",
        { description: isNew ? "Egg 1 of 3. Others hide in plain sight." : undefined },
      );
    });
  }, []);

  useKonamiCode(fire);
  return null;
}

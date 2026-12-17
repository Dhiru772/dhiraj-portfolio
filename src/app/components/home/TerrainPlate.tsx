"use client";

import { useCallback, useState } from "react";
import { Terrain } from "@lucasmarkes/hairline/react";

/**
 * One hairline plate on the home page. Terrain is eighty-one pillars on a
 * plinth that rise around the pointer and rest as a dune. The read-out is the
 * figure's own caption (a cell code, or "rest").
 */
export default function TerrainPlate() {
  const [readout, setReadout] = useState("rest");
  const handleRead = useCallback((text: string) => setReadout(text), []);

  return (
    <div className="bg-bg">
      <Terrain
        className="w-full"
        intensity={0.55}
        onRead={handleRead}
        label="Terrain: eighty-one pillars on a plinth that rise around the pointer and rest as a dune."
      />
      <div className="t-mono flex items-center justify-between gap-4 border-t border-line px-4 py-3 text-muted">
        <span>Fig. 03 — Terrain</span>
        <span aria-hidden="true" className="text-ember">
          {readout}
        </span>
      </div>
    </div>
  );
}

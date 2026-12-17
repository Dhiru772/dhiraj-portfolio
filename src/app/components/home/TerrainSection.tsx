import Reveal from "../site/Reveal";
import TerrainPlate from "./TerrainPlate";

export default function TerrainSection() {
  return (
    <section className="shell pb-24 md:pb-32">
      <Reveal>
        <div className="grid items-end gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="t-label">03 — Terrain</p>
            <h2 className="t-h2 mt-6 max-w-xs">A field, drawn in one hairline.</h2>
            <p className="t-body mt-4 max-w-sm text-text/85">
              Eighty-one pillars on a plinth. Move across them — they rise around
              the pointer, then settle back into a dune.
            </p>
          </div>

          <div className="w-full md:col-span-7 md:col-start-6 md:ml-auto md:max-w-[560px]">
            <div className="border border-line">
              <TerrainPlate />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

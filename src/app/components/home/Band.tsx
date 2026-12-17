import Image from "next/image";
import { now } from "@/content/now";

export default function Band() {
  return (
    <section className="relative">
      <div className="photo relative h-[44svh] w-full md:h-[62svh]">
        <Image
          src="/images/ridge.jpg"
          alt="A pine ridge above the valley, late light"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <p className="t-mono absolute bottom-5 left-0 w-full px-6 text-white/70 md:px-10">
          The ridge above the valley — the long way home
        </p>
      </div>

      <div className="shell py-20 md:py-24">
        <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="t-label">04 — Now</p>
            <p className="t-mono mt-2 text-muted">Updated {now.updated}</p>
          </div>

          <dl className="md:col-span-9 space-y-5">
            {now.items.map((item) => (
              <div key={item.label} className="grid gap-1 sm:grid-cols-12 sm:gap-6">
                <dt className="t-label sm:col-span-3">{item.label}</dt>
                <dd className="t-body sm:col-span-9 text-text/90">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

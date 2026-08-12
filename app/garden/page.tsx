export const metadata = {
  title: "The yard",
  description: "How Blushwick furnishes a patio as a set, not a pile of chairs.",
};

export default function GardenPage() {
  return (
    <div className="container max-w-3xl py-12 md:py-16">
      <p className="eyebrow">The yard</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight md:text-5xl">
        Shade, a chaise, a drink table
      </h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--ink-muted)]">
        <p>
          A patio works when the pieces share a finish. The Petal chaise next to
          the Petal drink table under a Petal umbrella looks like a room, not a
          clearance aisle.
        </p>
        <p>
          Blushwick listings are specified the way a showroom would: material,
          size, and sun-rated textiles—so you can match a sectional to the
          same-cover pillows.
        </p>
      </div>
    </div>
  );
}

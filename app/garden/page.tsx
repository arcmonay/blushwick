export const metadata = {
  title: "The yard",
  description: "How Blushwick furnishes a patio as a set, not a pile of chairs.",
};

export default function GardenPage() {
  return (
    <article className="poster" style={{ minHeight: "auto" }}>
      <p className="poster__ghost" aria-hidden>
        YARD
      </p>
      <div className="poster__copy" style={{ maxWidth: "36rem" }}>
        <p className="eyebrow">The yard</p>
        <h1 className="font-display poster__title">
          Shade, a chaise,
          <br />
          a drink table.
        </h1>
        <div className="poster__lede space-y-5" style={{ maxWidth: "32rem" }}>
          <p>
            A patio works when the pieces share a finish. The Petal chaise next
            to the Petal drink table under a Petal umbrella looks like a room,
            not a clearance aisle.
          </p>
          <p>
            Blushwick listings are specified the way a showroom would: material,
            size, and sun-rated textiles—so you can match a sectional to the
            same-cover pillows.
          </p>
        </div>
      </div>
    </article>
  );
}

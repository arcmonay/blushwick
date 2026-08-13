import Link from "next/link";

export const metadata = {
  title: "Outdoor living",
  description:
    "How Blushwick furnishes a patio as an outdoor living room — seating, shade, and dining that share a finish.",
};

export default function GardenPage() {
  return (
    <article className="page">
      <p className="section__eyebrow">Outdoor living</p>
      <h1>The comfort of a living room, outside</h1>
      <div className="space-y-5">
        <p>
          A patio works when seating, shade, and tables share a finish. Blushwick
          lists material, size, and sun-rated textiles so you can match a
          sectional to the same-cover pillows — or start with a patio bundle and
          be done.
        </p>
        <p>
          Browse by type, or open the full outdoor catalog and filter your way
          to a finished deck.
        </p>
        <Link href="/shop" className="btn">
          Shop outdoor
        </Link>
      </div>
    </article>
  );
}

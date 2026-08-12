export const metadata = {
  title: "Summer",
  description: "How Blushwick thinks about patio furniture.",
};

export default function SummerPage() {
  return (
    <div className="container max-w-3xl py-12 md:py-16">
      <p className="eyebrow">Summer</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight md:text-5xl">
        The patio is the room
      </h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--ink-muted)]">
        <p>
          A chaise without a side table is a trap. Shade without a sofa is a
          waiting room. Blushwick is specified as a set: recline, sit, eat,
          plant something, and stay until the mosquitoes win.
        </p>
        <p>
          Frames are aluminum or teak. Cushions are solution-dyed. Umbrellas
          actually rotate. None of it is indoor furniture with a hopeful
          warranty.
        </p>
      </div>
      <dl className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          ["Chaise", "The whole point. Wheels, a backrest, a place to tan."],
          ["Shade", "Cantilever if you can. Market if you must."],
          ["Dining", "Sling seats stay cooler than solid plastic."],
          ["Planters", "The edge of the deck is not optional."],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-2xl border border-[var(--line)] bg-white p-5"
          >
            <dt className="font-display text-xl text-[var(--ink)]">{k}</dt>
            <dd className="mt-2 text-sm text-[var(--ink-muted)]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

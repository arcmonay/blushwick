export const metadata = {
  title: "About",
  description: "About Blushwick patio furniture.",
};

export default function AboutPage() {
  return (
    <div className="container max-w-3xl py-12 md:py-16">
      <p className="eyebrow">About</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight md:text-5xl">
        Outdoor furniture with a sense of humor
      </h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--ink-muted)]">
        <p>
          Blushwick is a patio line for people who take the furniture seriously
          and the afternoon less so. Chaises, sofas, umbrellas, hammocks, and
          the little tables that hold the glass.
        </p>
        <p>
          Import{" "}
          <code className="text-[var(--copper)]">data/shopify-products.csv</code>{" "}
          when you are ready to sell. Until then, the shop and cart run on the
          local catalog.
        </p>
      </div>
    </div>
  );
}

export const metadata = {
  title: "Who",
  description: "About Blushwick patio furniture.",
};

export default function AboutPage() {
  return (
    <article className="poster" style={{ minHeight: "auto" }}>
      <p className="poster__ghost" aria-hidden>
        WHO
      </p>
      <div className="poster__copy" style={{ maxWidth: "36rem" }}>
        <p className="eyebrow">Who</p>
        <h1 className="font-display poster__title">
          Furniture with
          <br />
          a sense of humor.
        </h1>
        <div className="poster__lede space-y-5" style={{ maxWidth: "32rem" }}>
          <p>
            Blushwick is a patio line for people who take the furniture
            seriously and the afternoon less so. Chaises, sofas, umbrellas,
            hammocks, and the little tables that hold the glass.
          </p>
          <p>
            Import{" "}
            <code className="text-[var(--copper)]">data/shopify-products.csv</code>{" "}
            when you are ready to sell. Until then, the shop and bag run on the
            local catalog.
          </p>
        </div>
      </div>
    </article>
  );
}

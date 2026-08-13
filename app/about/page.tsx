export const metadata = {
  title: "About",
  description: "About Blushwick outdoor patio furniture.",
};

export default function AboutPage() {
  return (
    <article className="page">
      <p className="section__eyebrow">About</p>
      <h1>Patio furniture for real outdoor rooms</h1>
      <div className="space-y-5">
        <p>
          Blushwick is an outdoor furniture catalog for patios and decks —
          chaises, sofas, dining sets, umbrellas, hammocks, cushions, and
          matched bundles.
        </p>
        <p>
          The storefront is Shopify-ready. Import{" "}
          <code>data/shopify-products.csv</code> when you are ready to sell.
          Until credentials are set, the shop and cart run on the local catalog.
        </p>
      </div>
    </article>
  );
}

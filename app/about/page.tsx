export const metadata = {
  title: "About",
  description: "About Blushwick patio furniture.",
};

export default function AboutPage() {
  return (
    <article className="page">
      <p className="cell-brand">About</p>
      <h1 className="font-display">Furniture with a sense of humor.</h1>
      <div className="space-y-5">
        <p>
          Blushwick is a patio line for people who take the furniture seriously
          and the afternoon less so. Chaises, sofas, umbrellas, hammocks, and
          the little tables that hold the glass.
        </p>
        <p>
          Import <code>data/shopify-products.csv</code> when you are ready to
          sell. Until then, the shop and bag run on the local catalog.
        </p>
      </div>
    </article>
  );
}

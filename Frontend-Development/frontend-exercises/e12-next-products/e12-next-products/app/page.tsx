export default function HomePage() {
  return (
    <section className="page-section">
      <h2 className="page-title">Welcome to The Fake Store</h2>
      <p className="page-text">
        This demo shop uses the{" "}
        <a
          href="https://fakestoreapi.com/"
          target="_blank"
          rel="noreferrer"
          className="link"
        >
          Fake Store API
        </a>{" "}
        as a backend. You can browse products, see details and use this project
        as a base for your own e-commerce prototype.
      </p>
      <p className="page-text">
        Use the navigation bar to move between the Home, Products and About
        pages. Each product has its own page with more detailed information.
      </p>
    </section>
  );
}

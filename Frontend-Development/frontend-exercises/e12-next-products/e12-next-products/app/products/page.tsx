import Link from "next/link";
import { getProducts, type Product } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products: Product[] = await getProducts();

  return (
    <section className="page-section">
      <h2 className="page-title">Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-image-wrap">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
            </div>
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">{product.price} €</p>
            <p className="product-category">
              Category: <span>{product.category}</span>
            </p>
            <Link
              href={`/products/${product.id}`}
              className="btn btn-primary"
            >
              View details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

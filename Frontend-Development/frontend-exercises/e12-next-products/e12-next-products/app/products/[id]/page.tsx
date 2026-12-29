import Link from "next/link";
import { getProduct } from "../../../lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
 
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <section className="product-detail">
      <h1 className="page-title">The Product page</h1>

      <div className="product-detail-content">
        <div className="product-detail-image-wrap">
          <img
            src={product.image}
            alt={product.title}
            className="product-detail-image"
          />
        </div>

        <div className="product-detail-info">
          <h2 className="product-detail-title">{product.title}</h2>

          <p className="product-detail-description">
            {product.description}
          </p>

          <p className="product-detail-meta">
            <strong>Category:</strong> {product.category}
          </p>
          <p className="product-detail-meta">
            <strong>Price:</strong> {product.price} €
          </p>
          <p className="product-detail-meta">
            <strong>Rating:</strong> {product.rating.rate} (Count:{" "}
            {product.rating.count})
          </p>

          <Link href="/products" className="back-link">
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}
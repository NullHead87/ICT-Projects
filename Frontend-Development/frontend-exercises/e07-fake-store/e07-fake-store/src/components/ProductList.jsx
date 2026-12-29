import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductList() {
  const products = useSelector((state) => state.products.items);
  const dispatch = useDispatch();

  return (
    <div className="column">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p className="price">{p.price.toFixed(2)} €</p>
            <button onClick={() => dispatch(addToCart(p))}>
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

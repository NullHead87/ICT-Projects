import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cartSlice";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="column cart-column">
      <h2>Shopping Cart</h2>

      {items.length === 0 && <p>Cart is empty.</p>}

      {items.length > 0 && (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.title}</strong>
                  <div>
                    {item.quantity} x {item.price.toFixed(2)} €
                  </div>
                </div>
                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  -
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-footer">
            <p>Total: {total.toFixed(2)} €</p>
            <button onClick={() => dispatch(clearCart())}>Clear cart</button>
          </div>
        </>
      )}
    </div>
  );
}

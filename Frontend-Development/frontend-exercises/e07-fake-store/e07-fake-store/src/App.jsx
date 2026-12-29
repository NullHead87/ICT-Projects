import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setProducts } from "./features/productsSlice";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        dispatch(setProducts(res.data));
      } catch (err) {
        console.error(err);
      }
    }
    loadProducts();
  }, [dispatch]);

  return (
    <div className="app">
      <header className="header">
        <h1>Fake Store</h1>
      </header>
      <main className="main">
        <ProductList />
        <Cart />
      </main>
    </div>
  );
}

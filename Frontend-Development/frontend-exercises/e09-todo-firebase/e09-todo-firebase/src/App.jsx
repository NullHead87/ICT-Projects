import { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import "./App.css";

function Banner() {
  return <h1>Todo Firebase</h1>;
}

function ToDoFormAndList() {
  const [itemText, setItemText] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const todosCol = collection(db, "todos");
      const todoSnapshot = await getDocs(todosCol);
      const todos = todoSnapshot.docs.map((d) => ({
        text: d.data().text,
        id: d.id,
      }));
      setItems(todos);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!itemText.trim()) return;

    let newItem = { text: itemText };
    const docRef = await addDoc(collection(db, "todos"), newItem);
    newItem.id = docRef.id;

    setItems([...items, newItem]);
    setItemText("");
  };

  const removeItem = async (item) => {
    await deleteDoc(doc(db, "todos", item.id));
    setItems(items.filter((i) => i.id !== item.id));
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={itemText}
          onChange={(e) => setItemText(e.target.value)}
          placeholder="Write a new todo here"
        />
        <input type="submit" value="Add" />
      </form>

      <ul>
        {loading && <p>Loading...</p>}
        {items.map((item) => (
          <li key={item.id}>
            {item.text}{" "}
            <span onClick={() => removeItem(item)} style={{ cursor: "pointer" }}>
              x
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Banner />
      <ToDoFormAndList />
    </>
  );
}

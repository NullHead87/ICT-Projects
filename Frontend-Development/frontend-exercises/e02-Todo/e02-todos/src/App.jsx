import { useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa';
import './App.css'

function Banner() {
  return(
    <h1>Todos</h1>
  );
}

function ToDoFormAndList() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (editId) {
      setItems(items.map(i => i.id === editId ? { ...i, text } : i));
      setEditId(null);
    } else {
      setItems([...items, { id: Math.random(), text }]);
    }
    setText("");
  };

  const removeItem = (id) => {
    setItems(items.filter(i => i.id !== id));
    if (editId === id) {
      setEditId(null);
      setText("");
    }
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setText(item.text);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <input type="submit" value={editId ? "Update" : "Add"} />
      </form>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.text}{" "}
            <button onClick={() => startEdit(item)}>Edit</button>
            <button onClick={() => removeItem(item.id)}>X</button>
          </li>
        ))}
      </ul>
    </>
  );
}

function App() {
  return (
    <>
      <Banner />
      <ToDoFormAndList />
    </>
  );
}

export default App;


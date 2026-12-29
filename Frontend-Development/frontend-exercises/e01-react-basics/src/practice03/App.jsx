import { useState } from "react";
import "./practice03.css";

export default function App() {
  const [value, setValue] = useState(0);

  return (
    <div className="counter-container">
      <h1>Arvo: {value}</h1>

      <div className="buttons">
        <button className="btn decrease" onClick={() => setValue(value - 1)}>
          -
        </button>

        <button className="btn increase" onClick={() => setValue(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

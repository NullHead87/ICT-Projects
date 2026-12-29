import { useState } from "react";
import "./practice04.css";

function MyCalculator() {
  const [number1, setNumber1] = useState(0);
  const [number2, setNumber2] = useState(0);
  const [result, setResult] = useState(0);

  const buttonPressed = (calc) => {
    const n1 = Number(number1);
    const n2 = Number(number2);

    if (calc === "+") setResult(n1 + n2);
    else if (calc === "-") setResult(n1 - n2);
    else if (calc === "*") setResult(n1 * n2);
    else if (calc === "/") setResult(n2 !== 0 ? n1 / n2 : "NaN");
  };

  return (
    <div className="calculator">
      <h1>MyCalculator</h1>

      <div className="row">
        <label>
          Number 1:{" "}
          <input
            type="number"
            value={number1}
            onChange={(e) => setNumber1(e.target.value)}
            style={{ textAlign: "right" }}
          />
        </label>
      </div>

      <div className="row">
        <label>
          Number 2:{" "}
          <input
            type="number"
            value={number2}
            onChange={(e) => setNumber2(e.target.value)}
            style={{ textAlign: "right" }}
          />
        </label>
      </div>

      <div className="buttons">
        <button onClick={() => buttonPressed("+")}>+</button>
        <button onClick={() => buttonPressed("-")}>-</button>
        <button onClick={() => buttonPressed("*")}>*</button>
        <button onClick={() => buttonPressed("/")}>/</button>
      </div>

      <div className="row">
        <label>
          Result:{" "}
          <input
            value={result}
            style={{ textAlign: "right" }}
            readOnly
          />
        </label>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="calc-page">
      <MyCalculator />
    </div>
  );
}
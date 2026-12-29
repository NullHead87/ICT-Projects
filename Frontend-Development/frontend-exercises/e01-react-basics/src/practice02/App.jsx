import "./practice02.css";

export default function App() {

  const names = ["Pekka", "Liisa", "Kirsi", "Kari"];

  return (
    <div className="container">
      <h1>Nimet</h1>

      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

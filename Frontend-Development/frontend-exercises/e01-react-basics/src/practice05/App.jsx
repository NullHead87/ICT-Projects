import "./practice05.css";
import Person from "./person.jsx";

export default function App() {
  const persons = [
    {
      name: "Kirsi Kernel",
      image: "https://randomuser.me/api/portraits/women/31.jpg",
    },
    {
      name: "Matti Mainio",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      name: "Matti Merkusson",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
  ];

  return (
    <div className="persons-container">
      <h1>Persons</h1>

      <div className="persons-grid">
        {persons.map((person, index) => (
          <Person key={index} person={person} />
        ))}
      </div>
    </div>
  );
}

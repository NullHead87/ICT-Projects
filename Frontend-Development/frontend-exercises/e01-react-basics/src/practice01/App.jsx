import './practice01.css'

// Movie komponentti
function Movie({ title, lenght, year, place }) {
  return (
    <div className="movie">
      <h2>{title}</h2>
      <p>{year}</p>
      <p>Pituus: {lenght}</p>
      <p>{place}</p>
    </div>
  )
}

// App-komponentti (AINA vain yksi default export)
export default function App() {
  return (
    <div className="container">
      <h1>Leffat</h1>

      <Movie
        title="The Terminator"
        year="1984"
        lenght="107min"
        place="Sali 1"
      />

      <Movie
        title="Alien"
        year="1979"
        lenght="117min"
        place="Sali 2"
      />

      <Movie
        title="The Matrix"
        year="1999"
        lenght="136min"
        place="Sali 3"
      />
    </div>
  )
}

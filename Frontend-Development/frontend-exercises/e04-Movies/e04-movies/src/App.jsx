import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";
import YouTube from "react-youtube";
import "./App.css";

Modal.setAppElement("#root");

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGEPATH = "https://image.tmdb.org/t/p/w500";

function MovieItem({ movie }) {
  const [details, setDetails] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${API_KEY}&append_to_response=videos`
        );
        setDetails(res.data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchDetails();
  }, [movie.id]);

  const imageUrl = movie.poster_path ? IMAGEPATH + movie.poster_path : "";

  const genres = details?.genres?.map((g) => g.name).join(", ");

  const videoKey = details?.videos?.results?.[0]?.key;

  const openModal = () => {
    if (videoKey) {
      setIsOpen(true);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div className="movie-card">
        {imageUrl && <img src={imageUrl} alt={movie.original_title} />}
        <div className="movie-info">
          <h2>{movie.original_title}</h2>
          <p>{movie.overview}</p>
          {genres && (
            <p>
              <strong>Genres:</strong> {genres}
            </p>
          )}
          <p>
            <strong>Release date:</strong> {movie.release_date}
          </p>
          {videoKey && (
            <button className="trailer-button" onClick={openModal}>
              Watch trailer
            </button>
          )}
        </div>
      </div>

      <Modal
        isOpen={isOpen}
        onRequestClose={closeModal}
        className="modal"
        overlayClassName="overlay"
      >
        <div className="modal-content">
          <button className="close-button" onClick={closeModal}>
            ✕
          </button>
          {videoKey && (
            <YouTube
              videoId={videoKey}
              opts={{
                width: "100%",
                playerVars: { autoplay: 1 },
              }}
            />
          )}
        </div>
      </Modal>
    </>
  );
}

function MovieList({ movies, loading, error }) {
  if (loading) {
    return (
      <div className="status">
        <p>Loading, please wait...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status">
        <p>Can't load movies.</p>
      </div>
    );
  }

  return (
    <div className="list">
      {movies.map((movie, i) => (
        <MovieItem key={i} movie={movie} />
      ))}
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchNowPlaying() {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&append_to_response=videos`
        );
        setMovies(res.data.results || []);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchNowPlaying();
  }, []);

  return (
    <div className="app">
      <h1>Now Playing</h1>
      <MovieList movies={movies} loading={loading} error={error} />
    </div>
  );
}

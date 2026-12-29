import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const NOW_PLAYING_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US`;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

type Movie = {
  id: number;
  original_title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
};

type Genre = {
  id: number;
  name: string;
};

type Video = {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
};

type MovieDetails = {
  id: number;
  genres: Genre[];
  videos?: {
    results: Video[];
  };
};

type MovieCardProps = {
  movie: Movie;
  onOpenTrailer: (movie: Movie) => void;
};

function MovieCard({ movie, onOpenTrailer }: MovieCardProps) {
  const posterUrl = movie.poster_path ? IMAGE_BASE + movie.poster_path : "";

  return (
    <div className="movie-card" onClick={() => onOpenTrailer(movie)}>
      {posterUrl && (
        <img className="movie-poster" src={posterUrl} alt={movie.original_title} />
      )}
      <div className="movie-title">{movie.original_title}</div>
      <div className="movie-meta">
        {movie.release_date} · ⭐ {movie.vote_average.toFixed(1)}
      </div>
      <p className="movie-overview">
        {movie.overview || "No description available."}
      </p>
      <button
        className="trailer-button"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenTrailer(movie);
        }}
      >
        Katso traileri
      </button>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get<{ results: Movie[] }>(NOW_PLAYING_URL);
        setMovies(res.data.results);
      } catch {
        setError("Elokuvien lataus epäonnistui.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const openTrailer = async (movie: Movie) => {
    setSelectedMovie(movie);
    setModalOpen(true);
    setDetails(null);
    setDetailsLoading(true);

    try {
      const url = `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${API_KEY}&append_to_response=videos&language=en-US`;
      const res = await axios.get<MovieDetails>(url);
      setDetails(res.data);
    } catch {
      setDetails(null);
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMovie(null);
    setDetails(null);
  };

  const youtubeKey =
    details?.videos?.results.find(
      (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
    )?.key || null;

  const genresText = details?.genres.map((g) => g.name).join(", ") || "";

  return (
    <div className="app-root">
      <h1 className="app-title">Now Playing Movies</h1>

      {loading && <p>Ladataan elokuvia...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="movies-grid">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} onOpenTrailer={openTrailer} />
          ))}
        </div>
      )}

      {modalOpen && selectedMovie && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <button className="modal-close" type="button" onClick={closeModal}>
              ✕
            </button>

            <h2 className="modal-title">{selectedMovie.original_title}</h2>

            {genresText && <p className="modal-genres">{genresText}</p>}

            {detailsLoading && <p>Ladataan traileria...</p>}

            {!detailsLoading && youtubeKey && (
              <div className="modal-video">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeKey}`}
                  title="Movie trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {!detailsLoading && !youtubeKey && (
              <p>Tälle elokuvalle ei löytynyt YouTube-traileria.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import Moviecard from "./Moviecard";
import "../App.css";

export default function Movies({ handleWatchListAdd, handleWatchListDel, watchList }) {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/movie/day?api_key=0266a817df09f3f340f169ffc3a7393e")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (data && Array.isArray(data.results)) {
          setMovies(data.results);
        } else {
          setMovies([]);
          console.error("Unexpected API response:", data);
        }
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setError("Failed to load movies. Please try again later.");
        setMovies([]);
      });
  }, []);

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="moviegrid">
      {Array.isArray(movies) && movies.map(movie => (
        <Moviecard
          key={movie.id}
          poster_path={movie.poster_path}
          name={movie.title || movie.name}
          movObj={movie}
          watchList={watchList}
          handleWatchListAdd={handleWatchListAdd}
          handleWatchListDel={handleWatchListDel}
          isInWatchList={watchList.some(m => m.id === movie.id)}
        />
      ))}
    </div>
  );
}

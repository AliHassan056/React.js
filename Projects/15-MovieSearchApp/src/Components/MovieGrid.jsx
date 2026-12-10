import React, { useContext, useEffect, useState } from "react";
import Loading from "./Loading";
import { moviesContext } from "../Store/MoviesContext";
import MovieCard from "./MovieCard";
import styles from "./MovieGrid.module.css";
import { getMovies } from "../Api/getMovies";
import MovieDetails from "./MovieDetails";
const MovieGrid = () => {
  const [searchedMovie] = useContext(moviesContext);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  useEffect(() => {
    setLoading(true);
    console.log(selectedMovie);
    const fetchMovies = async () => {
      const movies = await getMovies(searchedMovie);
      setMovies(movies);
      setLoading(false);
    };
    fetchMovies();
  }, [searchedMovie, selectedMovie]);
  return (
    <>
      <div className={styles.MovieGrid}>
        {loading ? (
          <Loading></Loading>
        ) : (
          movies.map((movie, idx) => {
            return (
              <MovieCard
                key={idx}
                movieDetails={movie}
                selectDetails={setSelectedMovie}
              ></MovieCard>
            );
          })
        )}
      </div>

      {selectedMovie && (
        <div className={styles.overlay}>
          <MovieDetails
            movieDetails={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        </div>
      )}
    </>
  );
};

export default MovieGrid;

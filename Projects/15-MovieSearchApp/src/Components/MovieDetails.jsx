import React, { useEffect, useState } from "react";
import styles from "./MovieDetails.module.css";
import { getGenres } from "../API/getGenre.js";
import { IoMdClose } from "react-icons/io";

const MovieDetails = ({ movieDetails, onClose }) => {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    let active = true;

    async function fetchGenres() {
      try {
        const fetchedGenres = await getGenres();

        const matchedGenres = fetchedGenres
          .filter((genre) => movieDetails.genre_ids?.includes(genre.id))
          .map((genre) => genre.name);

        if (active) {
          setGenres(matchedGenres);
        }
      } catch (error) {
        console.error("Failed to fetch genres:", error);
      }
    }

    fetchGenres();

    return () => {
      active = false;
    };
  }, [movieDetails.genre_ids]);

  return (
    <div className={styles.mainDiv}>
      <button className={styles.closeBtn} onClick={onClose}>
        <IoMdClose size={30} />
      </button>

      <img
        className={styles.poster}
        src={`https://image.tmdb.org/t/p/w1280${movieDetails.backdrop_path}`}
        alt={movieDetails.title}
      />

      <h1 className={styles.title}>{movieDetails.title}</h1>

      <p className={styles.overview}>{movieDetails.overview}</p>

      <p className={styles.genres}>{genres.join(" • ")}</p>

      <p className={styles.rating}>
        ⭐ {movieDetails.vote_average?.toFixed(1) ?? "N/A"}
      </p>
    </div>
  );
};

export default MovieDetails;

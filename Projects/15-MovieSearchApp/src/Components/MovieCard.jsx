import React from "react";
import styles from "./MovieCard.module.css";

const MovieCard = ({ movieDetails , selectDetails }) => {
  const { poster_path, original_title, title, release_date, vote_average } =
    movieDetails;

  const year = release_date ? release_date.slice(0, 4) : "N/A";

  return (
    <div className={styles.movieCard} onClick={()=>selectDetails(movieDetails)}>
      {poster_path ? (
        <img
          className={styles.poster}
          src={`https://image.tmdb.org/t/p/w500${poster_path}`}
          alt={original_title}
        />
      ) : (
        <div className={styles.noPoster}>No Poster</div>
      )}

      <span className={styles.rating}>⭐ {vote_average?.toFixed(1)}</span>

      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.year}>{year}</p>
      </div>
    </div>
  );
};

export default MovieCard;

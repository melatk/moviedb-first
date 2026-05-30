import React from "react";
import styles from "./MovieCard.module.css";

import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

function MovieCard({ movie }) {
  if (!movie) return null;

  return (
    <div className={styles.cardwrapper}>
      {/* Poster */}
      <img
        src={movie.image?.medium}
        alt={movie.name}
        className={styles.poster}
      />

      {/* Hover Card */}
      <div className={styles.hoverCard}>
        <img
          src={movie.image?.medium}
          alt={movie.name}
          className={styles.hoverImage}
        />

        <div className={styles.badge}>Popular</div>

        <div className={styles.buttonRow}>
          <FaCirclePlay color="white" size={28} />
          <BsPlusCircle color="white" size={28} />
          <GoCheckCircleFill color="white" size={28} />
          <IoIosArrowDropdownCircle color="white" size={28} />
        </div>

        {/* TVMaze data */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>{movie.language}</span>
          <span className={styles.tag}>{movie.type}</span>
          <span className={styles.tag}>Rating: {movie.rating?.average || "N/A"}</span>
        </div>

        {/* Genres */}
        <div className={styles.genres}>
          {movie.genres?.map((g, i) => (
            <span key={i}>
              {g}
              {i < movie.genres.length - 1 && (
                <span className={styles.dot}> • </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;

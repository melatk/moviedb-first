import React, { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { fetchShows } from "../../api/api";

function DisplayRow() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchShows().then((data) => setMovies(data));
  }, []);

  return (
    <div className={styles.mainwrapper}>
      <SlideShow title="Trending" movies={movies.slice(0, 20)} />
      <SlideShow title="Popular" movies={movies.slice(20, 40)} />
      <SlideShow title="Top Rated" movies={movies.slice(40, 60)} />
      <SlideShow title="Drama" movies={movies.filter(m => m.genres.includes("Drama"))} />
      <SlideShow title="Comedy" movies={movies.filter(m => m.genres.includes("Comedy"))} />
    </div>
  );
}

export default DisplayRow;
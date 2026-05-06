import React, { useState } from "react";
import MovieCard from "../Components/Moviecard";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/Api";
import { useEffect } from "react";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        setLoading(true);
        const PopularMovies = await getPopularMovies(searchQuery);
        setMovies(PopularMovies);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch popular movies");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to search movies....");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          id="input"
          placeholder="Search for movies....."
          className="search-input "
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">loading....</div>
      ) : (
        <div className="movies-grid">
          {Array.isArray(movies) &&
            movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}
        </div>
      )}
    </div>
  );
};

export default Home;

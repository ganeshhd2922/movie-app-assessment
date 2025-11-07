import React from "react";
import Header from "../components/Header";
import { getFavorites, removeFavorite } from "../utils/storage";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IMG_BASE_URL } from "../utils/tmdb";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(getFavorites());
  }, []);

  const handleRemove = (id) => {
    removeFavorite(id);
    setMovies(getFavorites());
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <div className="pt-24 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-6 text-red-500">My List ❤️</h1>

        {movies.length === 0 ? (
          <div className="text-center text-gray-400 mt-20">
            <p className="text-xl">No favorites yet 😔</p>
            <p className="mt-2">Start adding movies to your list!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-900 rounded-lg overflow-hidden shadow-lg group transition"
              >
                <Link to={`/movie/${movie.id}`}>
                  <img
                    src={`${IMG_BASE_URL}${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                </Link>

                <div className="p-3">
                  <h3 className="font-semibold text-lg truncate">{movie.title}</h3>

                  <button
                    onClick={() => handleRemove(movie.id)}
                    className="bg-red-600 w-full py-2 mt-3 rounded hover:bg-red-700 transition font-semibold"
                  >
                    Remove ❌
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

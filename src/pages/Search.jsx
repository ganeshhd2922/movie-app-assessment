import React, { useState } from "react";
import Header from "../components/Header";
import { tmdbApi, IMG_BASE_URL } from "../utils/tmdb";
import { Link } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [bgImg, setBgImg] = useState("");

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const res = await tmdbApi.get(`/search/movie?query=${query}`);
    setResults(res.data.results);

    // Pick random background for cinematic feel
    const random = res.data.results[Math.floor(Math.random() * res.data.results.length)];
    if (random?.backdrop_path) {
      setBgImg(`https://image.tmdb.org/t/p/original${random.backdrop_path}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white">

      {/* Header */}
      <Header />

      {/* Background */}
      {bgImg && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm"
          style={{ backgroundImage: `url(${bgImg})` }}
        ></div>
      )}

      {/* Blur Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Search Box */}
      <div className="relative z-10 pt-32 max-w-2xl mx-auto text-center px-6">
        <h1 className="text-4xl font-extrabold mb-6">Search Movies</h1>

        <form onSubmit={searchMovies} className="flex gap-3 justify-center">
          <input
            type="text"
            placeholder="Search Netflix titles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full md:w-[70%] p-4 rounded-lg text-lg text-white 
                       shadow-lg border border-gray-400
                       focus:ring-4 focus:ring-red-500 focus:outline-none"
          />

          <button
            className="bg-red-600 px-6 py-4 font-bold rounded-lg text-lg hover:bg-red-700 transition shadow-lg"
          >
            Search
          </button>
        </form>
      </div>

      {/* Results */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 p-8">
        {results.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="group">
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={
                  movie.poster_path
                    ? `${IMG_BASE_URL}${movie.poster_path}`
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />

              {/* Hover Fade Bottom Title */}
              <div className="absolute bottom-0 left-0 w-full p-2 bg-black/70 opacity-0 group-hover:opacity-100 transition">
                <p className="text-sm font-semibold">{movie.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* If no results */}
      {!results.length && (
        <p className="relative z-10 text-center text-gray-400 mt-10 text-lg">
          
        </p>
      )}
    </div>
  );
}

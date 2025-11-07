import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import { tmdbApi, IMG_BASE_URL } from "../utils/tmdb";
import { addFavorite } from "../utils/storage";
import { Link } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    fetchMovieData();
  }, [id]);

  const fetchMovieData = async () => {
    const { data } = await tmdbApi.get(`/movie/${id}`, {
      params: { append_to_response: "videos,credits,recommendations" },
    });

    setMovie(data);
    setCast(data.credits?.cast?.slice(0, 12) || []);
    setRecs(data.recommendations?.results?.slice(0, 10) || []);

    const trailer =
      data.videos?.results?.find((v) => v.type === "Trailer") ||
      data.videos?.results?.find((v) => v.site === "YouTube");

    setTrailerKey(trailer ? trailer.key : null);
  };

  const formatTime = (minutes) => {
    if (!minutes) return "-";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h ? `${h}h ` : ""}${m}m`;
  };

  if (!movie)
    return (
      <div className="bg-black h-screen text-white flex justify-center items-center">
        Loading...
      </div>
    );

  return (
    <div className="bg-black min-h-screen text-white">
      <Header />

      {/* ====== Hero Section ====== */}
      <div className="relative w-full h-[75vh] overflow-hidden">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          className="w-full h-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

        <div className="absolute bottom-16 left-10 max-w-2xl space-y-4">
          <h1 className="text-5xl font-extrabold">{movie.title}</h1>
          <p className="text-gray-300 text-lg">
            {movie.overview?.slice(0, 180)}...
          </p>

          <div className="flex gap-4 flex-wrap pt-2">
            {/* Play Trailer */}
            {trailerKey && (
              <button
                onClick={() => setShowTrailer(true)}
                className="bg-white text-black px-6 py-3 font-semibold rounded hover:bg-gray-200 transition"
              >
                ▶ Watch Trailer
              </button>
            )}

            {/* Add To Watchlist */}
            <button
              onClick={() => addFavorite(movie)}
              className="bg-red-600 px-6 py-3 font-semibold rounded hover:bg-red-700 transition"
            >
              ❤️ Add to Favorites
            </button>
          </div>
        </div>
      </div>

      {/* ===== Info Section ===== */}
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div className="flex flex-wrap gap-3 text-sm md:text-base text-gray-300">
          <span className="border border-gray-600 px-3 py-1 rounded-md">
            {new Date(movie.release_date).getFullYear()}
          </span>
          <span className="border border-gray-600 px-3 py-1 rounded-md">
            ⭐ {movie.vote_average?.toFixed(1)} ({movie.vote_count} votes)
          </span>
          <span className="border border-gray-600 px-3 py-1 rounded-md">
            {formatTime(movie.runtime)}
          </span>
          <span className="border border-gray-600 px-3 py-1 rounded-md">
            {movie.status}
          </span>
        </div>

        {/* Genres */}
        <p className="text-gray-400">
          <b>Genres:</b> {movie.genres?.map((g) => g.name).join(", ") || "-"}
        </p>

        {/* Languages */}
        <p className="text-gray-400">
          <b>Languages:</b>{" "}
          {movie.spoken_languages?.map((l) => l.english_name).join(", ")}
        </p>

        {/* Production */}
        <p className="text-gray-400">
          <b>Production:</b>{" "}
          {movie.production_companies?.map((c) => c.name).join(", ") || "-"}
        </p>

        {/* ===== Cast ===== */}
        <h2 className="text-2xl font-bold mb-3">Top Cast</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {cast.map((actor) => (
            <div key={actor.id} className="text-center">
              <img
                src={
                  actor.profile_path
                    ? `${IMG_BASE_URL}${actor.profile_path}`
                    : "https://via.placeholder.com/150"
                }
                className="rounded-md w-full h-[220px] object-cover"
              />
              <p className="font-semibold mt-2 text-sm">{actor.name}</p>
              <p className="text-xs text-gray-400">{actor.character}</p>
            </div>
          ))}
        </div>

        {/* ===== Recommended Movies ===== */}
        <h2 className="text-2xl font-bold mt-10 mb-4">Recommended for You</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
          {recs.map((m) => (
            <Link
              key={m.id}
              to={`/movie/${m.id}`}
              className="min-w-[150px] hover:scale-105 transition"
            >
              <img
                src={`${IMG_BASE_URL}${m.poster_path}`}
                className="rounded-lg"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* ===== Trailer Modal ===== */}
      {showTrailer && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <iframe
            width="80%"
            height="80%"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            allow="autoplay; fullscreen"
            className="rounded-lg shadow-2xl"
          ></iframe>

          <button
            onClick={() => setShowTrailer(false)}
            className="absolute top-4 right-4 text-white text-2xl"
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { tmdbApi, IMG_BASE_URL } from "../utils/tmdb";
import { Link } from "react-router-dom";

export default function Browse() {
  const [featured, setFeatured] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  const [movies, setMovies] = useState({
    trending: [],
    popular: [],
    topRated: [],
    upcoming: [],
  });

  useEffect(() => {
    loadFeatured();
    loadMovies();
  }, []);

  const loadFeatured = async () => {
    const res = await tmdbApi.get("/movie/now_playing");
    const movie = res.data.results[Math.floor(Math.random() * res.data.results.length)];
    setFeatured(movie);

    const videoRes = await tmdbApi.get(`/movie/${movie.id}/videos`);
    const trailer = videoRes.data.results.find((v) => v.type === "Trailer");
    setTrailerKey(trailer ? trailer.key : null);
  };

  const loadMovies = async () => {
    const trending = await tmdbApi.get("/trending/movie/week");
    const popular = await tmdbApi.get("/movie/popular");
    const topRated = await tmdbApi.get("/movie/top_rated");
    const upcoming = await tmdbApi.get("/movie/upcoming");

    setMovies({
      trending: trending.data.results,
      popular: popular.data.results,
      topRated: topRated.data.results,
      upcoming: upcoming.data.results,
    });
  };

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <div className="relative w-screen h-screen">

        {/* Background video */}
        {trailerKey ? (
          <iframe
            className="absolute top-0 left-0 w-screen h-screen object-cover"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&modestbranding=1&showinfo=0&autohide=1&loop=1&playlist=${trailerKey}`}
            allow="autoplay; fullscreen"
          ></iframe>
        ) : (
          featured && (
            <img
              className="absolute top-0 left-0 w-screen h-screen object-cover"
              src={`https://image.tmdb.org/t/p/original${featured.backdrop_path}`}
              alt={featured.title}
            />
          )
        )}

       
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

       
        <div className="absolute top-0 left-0 w-full z-50">
          <Header />
        </div>

        {/* Hero content */}
        {featured && (
          <div className="absolute bottom-[22%] left-[5%] max-w-[600px] z-40">
            <h1 className="text-5xl font-extrabold mb-4 drop-shadow-xl">{featured.title}</h1>

            <p className="hidden md:block text-gray-300 text-lg mb-6 line-clamp-3 drop-shadow-xl">
              {featured.overview}
            </p>

            <div className="flex gap-3">
              <Link
                to={`/movie/${featured.id}`}
                className="bg-white text-black font-bold px-6 py-3 rounded hover:bg-opacity-80 transition"
              >
                ▶ Play
              </Link>
              <button className="bg-gray-800 bg-opacity-70 text-white px-6 py-3 rounded font-bold hover:bg-gray-700 transition">
                + My List
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Movie Rows */}
      <div className="mt-8 space-y-10">
        <MovieRow title="Trending Now" movies={movies.trending} />
        <MovieRow title="Popular on MovieFlix" movies={movies.popular} />
        <MovieRow title="Top Rated" movies={movies.topRated} />
        <MovieRow title="Upcoming Movies" movies={movies.upcoming} />
      </div>
    </div>
  );
}

function MovieRow({ title, movies }) {
  return (
    <div className="px-10">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="flex overflow-x-scroll scrollbar-hide space-x-6 py-2">
        {movies.map((m) => (
          <Link key={m.id} to={`/movie/${m.id}`} className="group">
            <div className="w-[180px] md:w-[220px] overflow-hidden rounded-lg">
              <img
                src={`${IMG_BASE_URL}${m.poster_path}`}
                className="w-full h-full object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:brightness-110"
              />
            </div>
            <p className="text-sm text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition">
              {m.title}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

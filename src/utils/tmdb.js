import axios from "axios";

export const API_KEY = "7141e5828fbb23b9f735c625902a6348";

export const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: API_KEY, append_to_response: "videos" },
});


export const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

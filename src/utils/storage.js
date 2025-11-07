// favorite movies from localStorage
export const getFavorites = () => {
  return JSON.parse(localStorage.getItem("favorites")) || [];
};

export const addFavorite = (movie) => {
  let favorites = getFavorites();

  if (favorites.some((m) => m.id === movie.id)) {
    alert(" Already in Favorites");
    return;
  }

  favorites.push(movie);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  alert(" Added to Favorites");
};


export const removeFavorite = (id) => {
  let updated = getFavorites().filter((movie) => movie.id !== id);
  localStorage.setItem("favorites", JSON.stringify(updated));
  alert("🗑 Removed from Favorites");
};


export const clearFavorites = () => {
  localStorage.removeItem("favorites");
  alert("🧹 Favorites cleared");
};

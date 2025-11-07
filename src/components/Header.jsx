
import React from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = localStorage.getItem("loggedIn");

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-black bg-opacity-80 fixed w-full z-10">
      <h1
        className="text-3xl font-bold text-red-600 cursor-pointer"
        onClick={() => navigate("/browse")}
      >
        NETFLIX
      </h1>

      {isLoggedIn && (
        <nav className="flex items-center gap-6 text-white">
          <Link to="/browse" className="hover:text-red-500">Home</Link>
          <Link to="/favorites" className="hover:text-gray-300">Favorites</Link>

          
          <Link to="/search" className="hover:text-gray-300 transition">Search</Link>


          <span className="text-sm text-gray-300">{user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </nav>
      )}
    </header>
  );
}

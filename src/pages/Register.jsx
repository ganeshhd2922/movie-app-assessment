import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../utils/auth";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};

    if (!name || name.trim().length < 3) err.name = "Enter your full name";
    if (!email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/))
      err.email = "Enter a valid email address";
    if (!password || password.length < 6)
      err.password = "Password must be at least 6 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validate()) return;

    registerUser({ name, email, password });
    alert("Account created successfully ✅ Login now");
    navigate("/");
  };

  return (
    <div className="h-screen bg-cover bg-[url('https://wallpaperaccess.com/full/2703652.png')] flex justify-center items-center">
      <div className="bg-black bg-opacity-80 p-8 w-[380px] rounded">

        <h1 className="text-3xl font-bold mb-6 text-white text-center">Sign Up</h1>

        <form className="flex flex-col gap-3" onSubmit={handleRegister}>
          <div>
            <input
              className="p-3 rounded w-full bg-gray-800 text-white"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <input
              className="p-3 rounded w-full bg-gray-800 text-white"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <input
              className="p-3 rounded w-full bg-gray-800 text-white"
              type="password"
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="bg-red-600 p-3 rounded font-bold hover:bg-red-700 mt-2"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 mt-4 text-center">
          Already a member?{" "}
          <Link to="/" className="text-red-500 hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

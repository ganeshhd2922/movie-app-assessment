import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");

  const validate = () => {
    const err = {};

    if (!email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/))
      err.email = "Enter valid email";
    if (!password) err.password = "Enter password";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (loginUser(email, password)) {
      localStorage.setItem("loggedIn", "true");
      navigate("/browse");
    } else {
      setAuthError("Invalid email or password ❌");
    }
  };

  return (
    <div className="h-screen bg-cover bg-[url('https://wallpaperaccess.com/full/2703652.png')] flex justify-center items-center">
      <div className="bg-black bg-opacity-80 p-8 w-[380px] rounded">

        <h1 className="text-3xl font-bold mb-6 text-white text-center">Sign In</h1>

        {authError && <p className="text-red-500 mb-2">{authError}</p>}

        <form className="flex flex-col gap-3" onSubmit={handleLogin}>
          <div>
            <input
              className="p-3 w-full rounded bg-gray-800 text-white"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div>
            <input
              className="p-3 w-full rounded bg-gray-800 text-white"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          <button className="bg-red-600 p-3 rounded font-bold hover:bg-red-700 mt-2">
            Sign In
          </button>
        </form>

        <p className="text-gray-400 mt-4 text-center">
          New to MovieFlix?{" "}
          <Link to="/register" className="text-red-500 hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

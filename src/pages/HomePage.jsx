// pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";

const HomePage = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "0.5rem", // rounded corners on all four corners
        padding: "2rem",
        background: "white", // subtle background gradient
      }}
    >
      {/* Card Content */}
      <div
        className="relative z-10 bg-white bg-opacity-90 shadow-xl p-10 max-w-lg w-full text-center flex flex-col items-center"
        style={{
          borderRadius: "0.5rem", // rounded corners on card
        }}
      >
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Welcome To Our <span className="text-blue-600">Gig App</span>
        </h1>

        {/* Description */}
        <p
          className="text-gray-700 mb-8"
          style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.2)" }}
        >
          Discover, post, and manage freelance gigs with ease.  
          Use the navigation bar to explore features like viewing all gigs, 
          creating new gigs, and managing your profile.
        </p>

        {/* Buttons */}
        {user === null && (
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-3 bg-blue-600 text-gray-900 font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition"
            >
              Log In
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-xl shadow-lg hover:bg-gray-300 transition"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

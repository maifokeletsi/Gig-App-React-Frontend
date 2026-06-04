// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";
import { hasAnyRole } from "../utils/roleUtils";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  // Normalize roles into an array of role names (["ROLE_USER", "ADMIN", ...])
  const userRoles = user?.roles?.map((role) =>
    typeof role === "string" ? role : role.name
  ) || [];


  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark w-100">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Connected Nodes
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            
            {(userRoles.includes("ROLE_USER") || 
              userRoles.includes("ROLE_SERVICE_PROVIDER") || 
              userRoles.includes("ROLE_ADMIN")) && (
                <li className="nav-item">
                  <Link to="/dashboard" className="nav-link">
                    Dashboard
                  </Link>
                </li>
            )}

            {user == null && (
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
            )}

            <li className="nav-item">
              <Link to="/about-us" className="nav-link">
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/our-services" className="nav-link">
                Our Services
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/contact-us" className="nav-link">
                Contact Us
              </Link>
            </li>

            {hasAnyRole(userRoles, ["ROLE_SERVICE_PROVIDER", "ROLE_USER", "ROLE_ADMIN"]) && (
              <li className="nav-item">
                <button
                  className="btn btn-link nav-link text-decoration-none"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React from "react";
import { useNavigate } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";
import { hasAnyRole } from "../utils/roleUtils";

function Dashboard() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  // Normalize roles into an array of role names (["ROLE_USER", "ADMIN", ...])
  const userRoles = user?.roles?.map((role) =>
    typeof role === "string" ? role : role.name
  ) || [];

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-gray">
      {/* Dashboard Card */}
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{ maxWidth: "600px", width: "100%" }}
      >
        <div className="card-body text-center">
          {/* Title */}
          <h2 className="card-title mb-4 fw-bold text-dark">
            Welcome, {user?.name || "to the Dashboard"}
          </h2>
          <p className="text-muted mb-4">
            Manage your gigs, applications, and advertisements easily from here.
          </p>

          {/* Action Buttons */}
          <div className="d-grid gap-3">
             {/* New Manage Profile Button */}
            <button
              className="btn btn-outline-dark  py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate(`/users/edit/${user?.id}`)}
            >
              👤 Manage Profile
            </button>

            {hasAnyRole(userRoles, ["ROLE_SERVICE_PROVIDER", "ROLE_ADMIN", "ROLE_USER"]) && (<button
              className="btn btn-outline-primary py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate("/gigs")}
            >
              📌 Apply For Advertised Gigs
            </button>)}
            
            <button
              className="btn btn-outline-success py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate("/gigs/create")}
            >
              📝 Advertised A Gig
            </button>
             
            <button
              className="btn btn-outline-warning py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate(`/gigs/userid/${user?.id}`)}
            >
              📂 Manage Your Advertised Gigs
            </button>

            {/* <button
              className="btn btn-outline-info py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate("/applications/applications-page")}
            >
              👥 View Advertised Gig Applicants
            </button> */}

            {userRoles.includes("ROLE_ADMIN") && (
            <button
              className="btn btn-outline-secondary py-2 fw-semibold rounded-3 shadow-sm"
              onClick={() => navigate("/grouped-gigs-with-application-counts")}
            >
              👥 Process Advertised Gig Applicants
            </button>)}

           
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

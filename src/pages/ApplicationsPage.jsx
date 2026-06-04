// src/components/ApplicationsPage.jsx
import React, { useEffect, useState } from "react";
import styles from "../components/fillWholeParentComponent.module.css";
import { parseJwt } from "../utils/parseJwt";
import { getGigsByUserId } from "../api/advertisedGigApi";
import {
  getApplicationByGigAdvertId,
  getApplicationById,
  updateApplication,
} from "../api/applicationApi";
import { useNavigate } from "react-router-dom";

const ApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [gigsMap, setGigsMap] = useState({});

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  useEffect(() => {
    if (!user?.id) return;

    const fetchGigs = async () => {
      try {
        const res = await getGigsByUserId(user.id);
        const gigs = res.data;

        const map = {};
        gigs.forEach((gig) => {
          map[gig.id] = gig;
        });
        setGigsMap(map);

        const applicationsResults = await Promise.all(
          gigs.map((gig) => getApplicationByGigAdvertId(gig.id))
        );

        // Ensure we extract data arrays correctly
        const allApplications = applicationsResults
          .map((res) => res.data || res) // support both API styles
          .flat();

        setApplications(allApplications);
      } catch (err) {
        console.error("Error fetching gigs or applications:", err);
      }
    };

    fetchGigs();
  }, [user?.id]);

  const handleUserDetails = (id) => {
    navigate(`/users/${id}`);
  };

  const handleApplicationStatus = async (id, msg) => {
    try {
      const res = await getApplicationById(id);
      const app = res.data || res; // normalize response

      const newApp = {
        userId: app.userId,
        advertisedGigId: app.advertisedGigId,
        status: msg,
      };

      await updateApplication(id, newApp);

      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: msg } : a))
      );
    } catch (err) {
      console.error("Error updating application:", err);
    }
  };

  // 🔙 back function
  const goBack = () => {
    window.history.back();
  };

  // Normalize roles
  const userRoles =
    user?.roles?.map((role) => (typeof role === "string" ? role : role.name)) ||
    [];

  return (
    <div className={`${styles.fillWholeParentComponent} container mt-4`}>
      <h3 className="mb-4 text-center">📋 Applications</h3>
      <div className="row">
        {applications.map((app) => {
          const gig = gigsMap[app.advertisedGigId];
          return (
            <div key={app.id} className=" mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">Application #{app.id}</h5>
                  <p className="card-text mb-1">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        app.status === "Accepted"
                          ? "bg-success"
                          : app.status === "Rejected"
                          ? "bg-danger"
                          : app.status === "Waiting List"
                          ? "bg-warning text-dark"
                          : "bg-secondary"
                      }`}
                    >
                      {app.status}
                    </span>
                  </p>
                  <p className="card-text mb-1">
                    <strong>Type of Gig:</strong>{" "}
                    {gig?.typeOfGig || "Loading..."}
                  </p>
                  <p className="card-text mb-3">
                    <strong>Description:</strong>{" "}
                    {gig?.description || "Loading..."}
                  </p>

                  <div className="mt-auto">
                    <button
                      className="btn btn-outline-primary w-100 mb-2"
                      onClick={() => handleUserDetails(app.userId)}
                    >
                      🔍 View Applicant Social Media Profile
                    </button>

                    {userRoles.includes("ROLE_ADMIN") && (
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <button
                          className="btn btn-success flex-grow-1"
                          onClick={() =>
                            handleApplicationStatus(app.id, "Accepted")
                          }
                        >
                          Accept
                        </button>
                        <button
                          className="btn btn-danger flex-grow-1"
                          onClick={() =>
                            handleApplicationStatus(app.id, "Rejected")
                          }
                        >
                          Reject
                        </button>
                        <button
                          className="btn btn-warning flex-grow-1"
                          onClick={() =>
                            handleApplicationStatus(app.id, "Waiting List")
                          }
                        >
                          Waitlist
                        </button>
                      </div>
                    )}

                    {/* 🔙 Back button (always visible) */}
                    <button
                      className="btn btn-outline-dark w-100"
                      onClick={goBack}
                    >
                      ◀️ Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {applications.length === 0 && (
          <p className="text-muted text-center">No applications found.</p>
        )}
      </div>
    </div>
  );
};

export default ApplicationsPage;

// src/components/ApplicationsAllPage.jsx
import React, { useEffect, useState } from "react";
import styles from "../components/fillWholeParentComponent.module.css";
import { parseJwt } from "../utils/parseJwt";
import {
  getApplicationByGigAdvertId,
  getApplicationById,
  updateApplication,
} from "../api/applicationApi";
import { useNavigate, useParams } from "react-router-dom";

const ApplicationsAllPage = () => {
  const { id } = useParams();
  const [applications, setApplications] = useState([]);
  const [gigDetails, setGigDetails] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  useEffect(() => {
    if (!id) return;

    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await getApplicationByGigAdvertId(id);
        const data = res.data || res;
        setApplications(data);

        // store gig details from first app if available
        if (data.length > 0) {
          setGigDetails({
            typeOfGig: data[0].typeOfGig,
            description: data[0].description,
          });
        }
      } catch (err) {
        console.error("Error fetching applications:", err);
        setError("Failed to load applications. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [id]);

  const handleUserDetails = (userId) => {
    navigate(`/users/${userId}`);
  };

  const handleApplicationStatus = async (appId, msg) => {
    try {
      const res = await getApplicationById(appId);
      const app = res.data || res;

      const newApp = {
        userId: app.userId,
        advertisedGigId: app.advertisedGigId,
        status: msg,
      };

      await updateApplication(appId, newApp);

      setApplications((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: msg } : a))
      );
    } catch (err) {
      console.error("Error updating application:", err);
      setError("Could not update application status.");
    }
  };

  // 🔙 Back button
  const goBack = () => {
    window.history.back();
  };

  const userRoles =
    user?.roles?.map((role) => (typeof role === "string" ? role : role.name)) ||
    [];

  return (
    <div className={`${styles.fillWholeParentComponent} container mt-4`}>
      <h3 className="mb-4 text-center">📋 Applications</h3>

      {error && <p className="text-danger text-center">{error}</p>}
      {loading && <p className="text-muted text-center">Loading...</p>}

      <div className="row">
        {applications.map((app) => (
          <div key={app.id} className="mb-4">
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
                  {gigDetails?.typeOfGig || "Loading..."}
                </p>
                <p className="card-text mb-3">
                  <strong>Description:</strong>{" "}
                  {gigDetails?.description || "Loading..."}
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
                  <button className="btn btn-outline-dark w-100" onClick={goBack}>
                    ◀️ Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {!loading && applications.length === 0 && (
          <p className="text-muted text-center">No applications found.</p>
        )}
      </div>
    </div>
  );
};

export default ApplicationsAllPage;

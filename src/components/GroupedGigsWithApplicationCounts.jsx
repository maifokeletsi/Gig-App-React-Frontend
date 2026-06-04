
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getGroupedGigsWithApplicationCounts } from "../api/applicationApi";
import styles from "../components/fillWholeParentComponent.module.css";

const GroupedGigsWithApplicationCounts = () => {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getGroupedGigsWithApplicationCounts()
      .then((data) => {
        setGigs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching gigs:", err);
        setError("Failed to load gigs. Please try again later.");
        setLoading(false);
      });
  }, []);

  // 🔙 Back button
  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className={`${styles.fillWholeParentComponent} container mt-4`}>
      <h3 className="mb-4 text-center">📋 Post Advertised</h3>

      {error && <p className="text-danger text-center">{error}</p>}
      {loading && <p className="text-muted text-center">Loading gigs...</p>}

      <div className="row">
        {gigs.map((gig) => (
          <div key={gig.advertisedGigId} className="mb-4 col-md-6 col-lg-4">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{gig.typeOfGig}</h5>

                <p className="card-text mb-1">
                  <strong>Description:</strong> {gig.description}
                </p>
                <p className="card-text mb-1">
                  <strong>Block:</strong> {gig.block}
                </p>
                <p className="card-text mb-1">
                  <strong>Payout Model:</strong> {gig.payoutModel}
                </p>
                <p className="card-text mb-1">
                  <strong>Full Payout:</strong> R{gig.fullPayout}
                </p>
                <p className="card-text mb-3">
                  <strong>Status:</strong>{" "}
                  <span
                    className={`badge ${
                      gig.isOpen ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {gig.isOpen ? "Open" : "Closed"}
                  </span>
                </p>

                <p className="card-text mb-3">
                  <strong>Applications:</strong> {gig.applicationCount}
                </p>

                <div className="mt-auto">
                  <Link
                    to={`/applications/applications-all-page/${gig.advertisedGigId}`}
                    className="btn btn-outline-primary w-100 mb-2"
                  >
                    🔍 View Applicants
                  </Link>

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
        ))}

        {!loading && gigs.length === 0 && (
          <p className="text-muted text-center">No gigs found.</p>
        )}
      </div>
    </div>
  );
};

export default GroupedGigsWithApplicationCounts;


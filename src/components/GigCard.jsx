import { Link, useNavigate } from "react-router-dom";

const GigCard = ({ gig, onDelete }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to the previous page
  };

  return (
    <div className="card shadow-lg rounded-3 border mb-4">
      <div className="card-body">
        {/* Gig Title */}
        <h2 className="card-title h4 fw-bold text-dark mb-3">
          {gig.typeOfGig}
        </h2>

        {/* Gig Description */}
        <p className="card-text text-muted mb-4">{gig.description}</p>

        {/* Gig Info */}
        <div className="mb-4 small text-secondary">
          <p className="mb-1">
            💰 <span className="fw-semibold text-dark">Payout:</span>{" "}
            {gig.fullPayout}
          </p>
          <p className="mb-0">
            📌 <span className="fw-semibold text-dark">Status:</span>{" "}
            <span className={`fw-bold ${gig.isOpen ? "text-success" : "text-danger"}`}>
              {gig.isOpen ? "Open" : "Closed"}
            </span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="d-flex flex-column flex-sm-row gap-3">
          <Link
            to={`/gigs/${gig.id}`}
            className="btn btn-outline-primary flex-fill shadow-sm fw-semibold"
          >
            🔍 View Details
          </Link>

          <Link
            to={`/gigs/edit/${gig.id}`}
            className="btn btn-outline-warning text-dark flex-fill shadow-sm fw-semibold"
          >
            ✏️ Edit
          </Link>

          <button
            onClick={() => onDelete(gig.id)}
            className="btn btn-outline-danger flex-fill shadow-sm fw-semibold"
          >
            🗑️ Delete
          </button>

          <button
            onClick={handleBack}
            className="btn btn-outline-dark flex-fill shadow-sm fw-semibold"
          >
            ◀️ Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default GigCard;

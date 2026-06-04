// src/components/GigCardAllGigs.jsx
import { Link } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";

const GigCardAllGigs = ({ gig, onApply }) => {
  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  const applicationData = {
    userId: user?.id ?? null,
    advertisedGigId: gig?.id ?? null,
    status: "To Be Processed",
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="card m-3 p-3 bg-white shadow-lg rounded-2xl border border-gray-200 hover:shadow-xl transition duration-300 ease-in-out">
      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        {gig?.typeOfGig}
      </h2>

      {/* Description */}
      <p className="text-gray-600 mb-4">{gig?.description}</p>

      {/* Gig Info */}
      <div className="text-sm text-gray-500 mb-4">
        <p>
          💰 <span className="font-medium text-gray-700">Payout:</span>{" "}
          {gig?.fullPayout}
        </p>
        <p>
          📌 <span className="font-medium text-gray-700">Status:</span>{" "}
          <span
            className={`font-bold ${
              gig?.isOpen ? "text-green-600" : "text-red-600"
            }`}
          >
            {gig?.isOpen ? "Open" : "Closed"}
          </span>
        </p>
      </div>

      {/* Buttons */}
      <div className="d-flex flex-column flex-sm-row gap-2 mt-4">
        {/* View Details */}
        <Link
          to={`/gigs-to-apply/${gig?.id}`}
          className="btn btn-outline-primary flex-fill text-center"
        >
          🔍 View Details
        </Link>

        {/* Apply */}
        <button
          onClick={() => onApply(applicationData)}
          className={`btn flex-fill text-center ${
            user
              ? "btn-outline-success"
              : "btn-secondary disabled cursor-not-allowed"
          }`}
          disabled={!user}
        >
          ✏️ Apply
        </button>
        {/* Back Button */}
        <button
          className="btn btn-outline-dark flex-fill"
          onClick={goBack}
        >
           ◀️ Back
        </button>
      </div>
    </div>
  );
};

export default GigCardAllGigs;

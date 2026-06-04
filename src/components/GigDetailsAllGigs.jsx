// src/components/GigDetailsAllGigs.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getGigById } from "../api/advertisedGigApi";

const GigDetailsAllGigs = () => {
  const { id } = useParams();
  const [gig, setGig] = useState(null);

  useEffect(() => {
    const fetchGig = async () => {
      try {
        const res = await getGigById(id);
        setGig(res.data ?? res); // handle axios or fetch response
      } catch (err) {
        console.error("Error fetching gig:", err);
      }
    };
    fetchGig();
  }, [id]);

  if (!gig)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      {/* Card */}
      <div className="card p-3 bg-white shadow-lg rounded-2xl p-8 max-w-3xl w-full">
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {gig.typeOfGig}
        </h1>

        {/* Description & Details */}
        <div className="text-gray-700 space-y-2 mb-6">
          <p>{gig.description}</p>
          <p>
            💰 <span className="font-medium">Payout:</span> {gig.fullPayout}
          </p>
          <p>
            📌 <span className="font-medium">Status:</span>{" "}
            <span
              className={`font-bold ${
                gig.isOpen ? "text-green-600" : "text-red-600"
              }`}
            >
              {gig.isOpen ? "Open" : "Closed"}
            </span>
          </p>
          <p> 📍 <span className="font-medium">Block:</span> {gig.block}</p>
          {/* <p>🏢 <span className="font-medium">Block:</span> {gig.block}</p>
          <p>
            <span className="font-medium">Location:</span> {gig.latitude},{" "}
            {gig.longitude}
          </p> */}
          <p>Below are images of the gig:</p>
        </div>

        {/* Bootstrap Carousel */}
        {gig.imagesIds?.length > 0 && (
          <div
            id="gigImagesCarousel"
            className="carousel slide mb-6"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {gig.imagesIds.map((imgId, index) => (
                <div
                  key={imgId}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <img
                    src={`https://connectednodes-backend-production.up.railway.app/api/gig-images/${imgId}`}
                    alt="Gig Image"
                    className="d-block w-100 img-fluid rounded"
                  />
                </div>
              ))}
            </div>

            {/* Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#gigImagesCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#gigImagesCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        )}

        {/* Back Button */}
        <button
          className="btn btn-outline-dark inline-block bg-blue-500 hover:bg-blue-600 mt-3 font-semibold px-6 py-3 rounded-lg shadow transition"
          onClick={goBack}
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default GigDetailsAllGigs;

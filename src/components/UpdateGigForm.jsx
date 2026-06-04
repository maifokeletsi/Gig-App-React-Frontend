// src/components/UpdateGigForm.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8081/api/advertised-gigs";
//const API_URL = "https://connectednodes-backend-production.up.railway.app/api/advertised-gigs";

const UpdateGigForm = ({ gigId }) => {
  const [gigData, setGigData] = useState({
    payoutModel: "",
    fullPayout: "",
    typeOfGig: "",
    description: "",
    isOpen: true,
    block: "",
    longitude: "",
    latitude: "",
    userId: "",
  });
  const [files, setFiles] = useState([]);

  // Fetch gig details on load
  useEffect(() => {
    axios.get(`${API_URL}/${gigId}`).then((res) => {
      setGigData(res.data);
    });
  }, [gigId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setGigData({
      ...gigData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append(
      "gig",
      new Blob([JSON.stringify(gigData)], { type: "application/json" })
    );

    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const res = await axios.put(`${API_URL}/${gigId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Gig updated successfully!");
      console.log(res.data);

      window.history.back();
    } catch (err) {
      console.error(err);
      alert("Error updating gig");
    }
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <h3 className="mb-3">Update Gig</h3>

        <div className="mb-3">
        <label className="form-label">Payout Model</label>
        <select
            className="form-select"
            name="payoutModel"
            value={gigData.payoutModel}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Payout Model --</option>
            <option value="After Each Quater Of Work Is Finished">After Each Quater Of Work Is Finished</option>
            <option value="After Half Of Work Is Finished">After Half Of Work Is Finished</option>
            <option value="After All Work Is Finished">After All Work Is Finished</option>
            <option value="Other">Other</option>
         </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Full Payout</label>
          <input
            type="number"
            step="0.01"
            className="form-control"
            name="fullPayout"
            value={gigData.fullPayout}
            onChange={handleChange}
            placeholder="Enter amount"
          />
        </div>

        <div className="mb-3">
          
           <label className="form-label">Type of Gig</label>
           <select
              className="form-select"
              name="typeOfGig"
              value={gigData.typeOfGig}
              onChange={handleChange}
              required
           >
              <option value="">-- Select Gig Type --</option>
              <option value="Gardening">Gardening</option>
              <option value="Tutoring">Tutoring</option>
              <option value="Cleaning">Cleaning</option>
              <option value="GroceryShoppingDeliveries">Grocery Shopping Deliveries</option>
              <option value="ResturentTakeAwayDelivery">Restaurant Take Away Deliveries</option>
              <option value="IT Support">IT Support</option>
              <option value="Construction">Construction</option>
              <option value="Other">Other</option>
            </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            value={gigData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Write a short description of the gig"
          ></textarea>
        </div>

        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            name="isOpen"
            checked={gigData.isOpen}
            onChange={handleChange}
          />
          <label className="form-check-label">Gig is Open</label>
        </div>

        <div className="mb-3">
          <label className="form-label">Block / Area</label>
          <input
            type="text"
            className="form-control"
            name="block"
            value={gigData.block}
            onChange={handleChange}
            placeholder="Enter location block"
          />
        </div>

        {/* <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Longitude</label>
            <input
              type="number"
              step="0.000001"
              className="form-control"
              name="longitude"
              value={gigData.longitude}
              onChange={handleChange}
              placeholder="Longitude"
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Latitude</label>
            <input
              type="number"
              step="0.000001"
              className="form-control"
              name="latitude"
              value={gigData.latitude}
              onChange={handleChange}
              placeholder="Latitude"
            />
          </div>
        </div> */}

        <div className="mb-3">
          <label className="form-label">Upload Images</label>
          <input
            type="file"
            className="form-control"
            name="files"
            multiple
            onChange={handleFileChange}
          />
        </div>

          <button type="submit" className="btn btn-outline-primary mb-2">
            Update Gig
          </button>
          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={goBack}
          >
            Back
          </button>
      </form>
    </div>
  );
};

export default UpdateGigForm;

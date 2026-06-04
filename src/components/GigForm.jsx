// src/components/GigForm.jsx
import { useState } from "react";
import { parseJwt } from "../utils/parseJwt";

const GigForm = ({ onSubmit }) => {
  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  const [formData, setFormData] = useState({
    payoutModel: "",
    fullPayout: "",
    typeOfGig: "",
    description: "",
    isOpen: true,
    block: "",
    longitude: "",
    latitude: "",
    userId: user?.id,
  });

  const [files, setFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      // console.log("formData: ", formData)
      onSubmit({ data: formData, files });
      window.history.back();
    }
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <h3 className="mb-3">Create a New Gig</h3>

        <div className="mb-3">
        <label className="form-label">Payout Model</label>
        <select
            className="form-select"
            name="payoutModel"
            value={formData.payoutModel}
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
            value={formData.fullPayout}
            onChange={handleChange}
            placeholder="Enter amount"
          />
        </div>

        <div className="mb-3">
          
           <label className="form-label">Type of Gig</label>
           <select
              className="form-select"
              name="typeOfGig"
              value={formData.typeOfGig}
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
            value={formData.description}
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
            checked={formData.isOpen}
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
            value={formData.block}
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
              value={formData.longitude}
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
              value={formData.latitude}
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
            Create Gig
          </button>
          <button
            type="button"
            onClick={goBack}
            className="btn btn-outline-dark"
          >
            Back
          </button>
      </form>
    </div>
  );
};

export default GigForm;

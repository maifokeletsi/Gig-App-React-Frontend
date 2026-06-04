
import { useState, useEffect } from "react";

const UserUpdateForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    email: "",
    cellPhoneNum: "",
    socialMediaName: "",
    socialMediaUsername: "",
    ...initialData,
  });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, ...initialData }));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <h3 className="mb-3">Update Profile</h3>

         <div className="mb-3">
          <label className="form-label">Social Media Username</label>
          <input
            type="text"
            name="socialMediaUsername"
            className="form-control"
            placeholder="Enter social media username"
            value={formData.socialMediaUsername}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
        <label className="form-label">Social Media Name</label>
        <select
            className="form-select"
            name="socialMediaName"
            onChange={handleChange}
            required
          >
            <option value="">-- Select Associated Social Media Platform --</option>
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
            <option value="LinkedIn">LinkedIn</option>
         </select>
         </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cell Phone Number</label>
          <input
            type="text"
            name="cellPhoneNum"
            className="form-control"
            placeholder="Enter your phone number"
            value={formData.cellPhoneNum}
            onChange={handleChange}
          />
        </div>


          <button type="submit" className="btn btn-outline-primary mb-2">
            Update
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

export default UserUpdateForm;

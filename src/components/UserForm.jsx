// src/components/UserForm.jsx
import { useState, useEffect } from "react";

const UserForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
    if (onSubmit) {
      onSubmit(formData);
      window.history.back();
    }
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <h3 className="mb-3">Sign Up</h3>

        <div className="mb-3">
          <label className="form-label">Social Media Username</label>
          <input
            type="text"
            className="form-control"
            name="socialMediaUsername"
            value={formData.socialMediaUsername}
            onChange={handleChange}
            placeholder="Enter social media username"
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
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Cell Phone Number</label>
          <input
            type="text"
            className="form-control"
            name="cellPhoneNum"
            value={formData.cellPhoneNum}
            onChange={handleChange}
            placeholder="Enter cell phone number"
          />
        </div>

       

        <button type="submit" className="btn btn-outline-primary mb-2">
          Sign Up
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

export default UserForm;

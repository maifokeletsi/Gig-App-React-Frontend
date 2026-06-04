import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updatePassword } from "../api/userApi";

const CreateNewPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const { id } = useParams(); // id from reset link URL
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("❌ Passwords do not match.");
      return;
    }

    try {
      const response = await updatePassword({
      email: id,
      newPassword: newPassword
    });

      alert(response.data);
      
      setSuccess("✅ Your password has been successfully reset!");
      
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
       alert(err.message || "Failed to reset password.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <div className="card-body">
          <h3 className="card-title text-center mb-4 text-dark fw-bold">
            Create New Password 🔒
          </h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">New Password</label>
              <input
                type="password"
                className="form-control rounded-3"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control rounded-3"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button
              className="btn btn-outline-success w-100 py-2 rounded-3 fw-bold shadow-sm"
              type="submit"
            >
              Update Password
            </button>
          </form>

          <div className="text-center mt-3">
            <small
              className="text-muted"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              🔙 Back to Login
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNewPassword;

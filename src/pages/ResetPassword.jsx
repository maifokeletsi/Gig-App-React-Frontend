import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getValidateUserByEmail } from "../api/userApi";

const ResetPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleResetPassword = async (e) => {
    e.preventDefault();

    try {
      const doesExist = await getValidateUserByEmail(email);

      //console.log('doesExist.data: ', doesExist.data)

      if (doesExist.data) {
        navigate(`/create-new-password/${email}`);
      } else {
        alert("❌ Your email is not registered with us.");
      }
    } catch (err) {
      console.error("Error validating email:", err);
      alert("⚠️ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4 text-dark fw-bold">
            Reset Password 🔑
          </h3>

          <form onSubmit={handleResetPassword}>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Enter your email</label>
              <input
                type="email"
                className="form-control rounded-3"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              className="btn btn-outline-primary w-100 py-2 rounded-3 fw-bold shadow-sm"
              type="submit"
            >
              Continue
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

export default ResetPassword;

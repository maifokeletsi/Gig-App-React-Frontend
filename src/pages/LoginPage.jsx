import { useState } from "react";
import { login } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";

const LoginPage = () => {
   const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous error

    try {
      const res = await login(formData);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);

        const token = localStorage.getItem("token");
        const user = token ? parseJwt(token) : null;

        navigate("/dashboard"); // redirect to dashboard
        alert(user.message);
      } else {
        //console.log("Msg: " + res.data.message.replace(/^\d+\s+\w+\s+/, "").replace(/"/g, ""));
        alert(res.data.message.replace(/^\d+\s+\w+\s+/, "").replace(/"/g, ""));
      }
    } catch {
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4 text-dark fw-bold">
            Welcome Back 👋
          </h3>
           {error && <p className="mt-4 text-red-600">{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control rounded-3"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control rounded-3"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="btn btn-success w-100 py-2 rounded-3 fw-bold shadow-sm"
              type="submit"
            >
              Log In
            </button>
          </form>

          <div className="text-center">
            <button
              className="btn btn-outline-dark w-100 mt-2 mb-4 fw-bold"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
            <small className="d-block mb-2">
              <span
                className="text-primary fw-semibold"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/reset-password")}
              >
                Forgot Password?
              </span>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById } from "../api/userApi";
import styles from "../components/fillWholeParentComponent.module.css";

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getUserById(id).then((res) => setUser(res.data));
    
  }, [id]);

  

  if (!user) return <p className="text-center mt-4">Loading...</p>;

  const handleSearch = () => {
    const query = `${user.socialMediaUsername} ${user.socialMediaName}`;
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(url, "_blank");
  };

  // 🔙 back function
  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className={`${styles.fillWholeParentComponent} container mt-4`}>
      <h3 className="mb-4 text-center">👤 Applicant Details</h3>

      <div className="row justify-content-center">
        <div className="col">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <p className="card-text mb-1">
                <strong>Social Media:</strong>{" "}
                {user.socialMediaName || "N/A"}
              </p>
              <p className="card-text mb-1">
                <strong>Name:</strong>{" "}
                {user.socialMediaUsername || "N/A"}
              </p>
              {/* <p className="card-text mb-1">
                <strong>Social Media:</strong>{" "}
                {user.socialMediaName || "N/A"}
              </p> */}
              <p className="card-text mb-1">
                <strong>Phone:</strong> {user.cellPhoneNum || "N/A"}
              </p>
              <p className="card-text mb-3">
                <strong>Email:</strong> {user.email || "N/A"}
              </p>

              <div className="mt-auto">
                <button
                  className="btn btn-outline-primary w-100 mb-2"
                  onClick={handleSearch}
                >
                  🔎 Search More Info
                </button>

                <button
                  className="btn btn-outline-dark w-100"
                  onClick={goBack}
                >
                  ◀️ Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;

import { Navigate } from "react-router-dom";
import { parseJwt } from "../utils/parseJwt";

const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  if (!user) {
    return <Navigate to="/login" />;
  }

  // Normalize roles → ["ROLE_USER", "ADMIN", ...]
  const userRoles = user?.roles?.map((role) =>
    typeof role === "string" ? role : role.name
  ) || [];

  const hasRole = userRoles.some((role) => allowedRoles.includes(role));

  if (!hasRole) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default PrivateRoute;

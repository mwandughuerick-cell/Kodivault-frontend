import { Navigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { getDashboardPathForRole } from "../utils/roles";

function ProtectedRoute({ children, role }) {
  const { currentUser } = useAppContext();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  if (role && currentUser.role !== role) {
    return <Navigate replace to={getDashboardPathForRole(currentUser.role)} />;
  }

  return children;
}

export default ProtectedRoute;

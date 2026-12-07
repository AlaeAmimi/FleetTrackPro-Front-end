
import { Navigate, Outlet } from "react-router-dom";

function RequireRole({ session, allowedRoles }) {
  if (!allowedRoles.includes(session.user.role)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}

export default RequireRole;

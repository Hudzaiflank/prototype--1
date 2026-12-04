import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";
import { PageSkeleton } from "../components/common/PageSkeleton";

export function ProtectedRoute() {
  const { user, isLoading } = useAuthContext();
  const location = useLocation();
  if (isLoading) return <PageSkeleton />;
  if (!user)
    return <Navigate to="/login" state={{ from: location }} replace />;
  if (
    user.mustChangePassword &&
    location.pathname !== "/change-password"
  )
    return <Navigate to="/change-password" replace />;
  return <Outlet />;
}

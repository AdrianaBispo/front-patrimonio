import { Navigate } from "react-router-dom";
import { useAuthSession } from "../session/AuthSessionContext";

export default function RequirePermission({ permission, children }) {
  const { can } = useAuthSession();

  if (!can(permission)) {
    return <Navigate to="/sem-permissao" replace />;
  }

  return children;
}

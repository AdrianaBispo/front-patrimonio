import { Navigate } from "react-router-dom";
import { HOME_ROUTES } from "../permissions";
import { useAuthSession } from "../session/AuthSessionContext";

export default function HomeRedirect() {
  const { can } = useAuthSession();
  const destination = HOME_ROUTES.find((route) => can(route.permission));

  return <Navigate to={destination?.path ?? "/sem-permissao"} replace />;
}

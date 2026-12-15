import { Route, Routes } from "react-router-dom";

import RolesListPage from "../../features/roles/pages/RolesListPage";
import RolesCreatePage from "../../features/roles/pages/RolesCreatePage";
import RolesEditPage from "../../features/roles/pages/RolesEditPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function RoleRoute() {
  return (
    <Routes>
      <Route index element={<RequirePermission permission={PERMISSIONS.rolesView}><RolesListPage /></RequirePermission>} />
      <Route path="cadastrar" element={<RequirePermission permission={PERMISSIONS.rolesCreate}><RolesCreatePage /></RequirePermission>} />
      <Route path="editar/:id" element={<RequirePermission permission={PERMISSIONS.rolesUpdate}><RolesEditPage /></RequirePermission>} />
    </Routes>
  );
}

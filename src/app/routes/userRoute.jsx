import { Routes, Route } from "react-router-dom";
import UserListPage from "../../features/user/pages/UserListPage";
import UserCreatePage from "../../features/user/pages/UserCreatePage";
import UserEditPage from "../../features/user/pages/UserEditPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function UserRoute() {
  return (
    <Routes>
      {/* Rota padrão (Ex: /users) -> Lista de Usuários */}
      <Route index element={<RequirePermission permission={PERMISSIONS.usersView}><UserListPage /></RequirePermission>} />
      <Route path="/cadastrar" element={<RequirePermission permission={PERMISSIONS.usersCreate}><UserCreatePage /></RequirePermission>} />
      <Route path="/editar/:id" element={<RequirePermission permission={PERMISSIONS.usersUpdate}><UserEditPage /></RequirePermission>} />
    </Routes>
  );
}
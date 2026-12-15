import { Routes, Route } from "react-router-dom";
import CategoryListPage from "../../features/categories/pages/CategoryListPage";
import CategoryCreatePage from "../../features/categories/pages/CategoryCreatePage";
import CategoryEditPage from "../../features/categories/pages/CategoryEditPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function CategoryRoute() {
  return (
    <Routes>
      <Route index element={<RequirePermission permission={PERMISSIONS.categoriesView}><CategoryListPage /></RequirePermission>} />
      <Route path="/cadastrar" element={<RequirePermission permission={PERMISSIONS.categoriesCreate}><CategoryCreatePage /></RequirePermission>} />
      <Route path="/editar/:id" element={<RequirePermission permission={PERMISSIONS.categoriesUpdate}><CategoryEditPage /></RequirePermission>} />
    </Routes>
  );
}

import { Routes, Route } from "react-router-dom";
import EquipmentTypeListPage from "../../features/equipmentType/pages/EquipmentTypeListPage";
import EquipmentTypeCreatePage from "../../features/equipmentType/pages/EquipmentTypeCreatePage";
import EquipmentTypeEditPage from "../../features/equipmentType/pages/EquipmentTypeEditPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function EquipmentTypeRoute() {
  return (
    <Routes>
      <Route index element={<RequirePermission permission={PERMISSIONS.equipmentTypesView}><EquipmentTypeListPage /></RequirePermission>} />
      <Route path="/cadastrar" element={<RequirePermission permission={PERMISSIONS.equipmentTypesCreate}><EquipmentTypeCreatePage /></RequirePermission>} />
      <Route path="/editar/:id" element={<RequirePermission permission={PERMISSIONS.equipmentTypesUpdate}><EquipmentTypeEditPage /></RequirePermission>} />
    </Routes>
  );
}

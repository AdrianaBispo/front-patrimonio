import { Routes, Route } from "react-router-dom";
import EquipmentListPage from "../../features/equipment/pages/EquipmentListPage";
import EquipmentCreatePage from "../../features/equipment/pages/EquipmentCreatePage";
import EquipmentEditPage from "../../features/equipment/pages/EquipmentEditPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function EquipmentRoute() {
  return (
    <Routes>
      <Route index element={<RequirePermission permission={PERMISSIONS.equipmentView}><EquipmentListPage /></RequirePermission>} />
      <Route path="/cadastrar" element={<RequirePermission permission={PERMISSIONS.equipmentCreate}><EquipmentCreatePage /></RequirePermission>} />
      <Route path="/editar/:id" element={<RequirePermission permission={PERMISSIONS.equipmentUpdate}><EquipmentEditPage /></RequirePermission>} />
    </Routes>
  );
}

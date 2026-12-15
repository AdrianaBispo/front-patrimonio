import { Route, Routes } from "react-router-dom";
import EquipmentHistoryListPage from "../../features/equipmentHistory/pages/EquipmentHistoryListPage";
import RequirePermission from "../../features/auth/components/RequirePermission";
import { PERMISSIONS } from "../../features/auth/permissions";

export default function EquipmentHistoryRoute() {
  return (
    <Routes>
      <Route index element={<RequirePermission permission={PERMISSIONS.equipmentHistoryView}><EquipmentHistoryListPage /></RequirePermission>} />
    </Routes>
  );
}

export const PERMISSIONS = {
  usersView: "read-users",
  usersCreate: "create-users",
  usersUpdate: "update-users",
  usersDelete: "delete-users",
  rolesView: "admin",
  rolesCreate: "admin",
  rolesUpdate: "admin",
  categoriesView: "get-all-categoria",
  categoriesCreate: "create-categoria",
  categoriesUpdate: "update-categoria",
  equipmentView: "get-all-equipaments",
  equipmentCreate: "create-equipaments",
  equipmentUpdate: "update-equipaments",
  equipmentTypesView: "get-all-tipo-equipamento",
  equipmentTypesCreate: "create-tipo-equipamento",
  equipmentTypesUpdate: "update-tipo-equipamento",
  equipmentTypesActivate: "activate-tipo-equipamento",
  equipmentTypesDeactivate: "desactivate-tipo-equipamento",
  equipmentHistoryView: "get-all-historic-equipaments",
} as const;

export const HOME_ROUTES: { permission: string; path: string }[] = [
  { permission: PERMISSIONS.usersView, path: "/users" },
  { permission: PERMISSIONS.equipmentView, path: "/equipamentos" },
  { permission: PERMISSIONS.categoriesView, path: "/categorias" },
  { permission: PERMISSIONS.equipmentTypesView, path: "/tipo-equipamento" },
  { permission: PERMISSIONS.equipmentHistoryView, path: "/historico-equipamentos" },
  { permission: PERMISSIONS.rolesView, path: "/roles" },
];

function addNames(target: Set<string>, value: unknown) {
  if (!Array.isArray(value)) return;

  for (const item of value) {
    if (typeof item === "string") {
      target.add(item);
      continue;
    }

    if (!item || typeof item !== "object") continue;

    const record = item as { name?: unknown; permissions?: unknown };
    if (typeof record.name === "string") {
      target.add(record.name);
    }
    addNames(target, record.permissions);
  }
}

export function collectPermissionNames(payload: unknown): Set<string> {
  const names = new Set<string>();
  if (!payload || typeof payload !== "object") return names;

  const root = payload as Record<string, unknown>;
  const user =
    root.user && typeof root.user === "object"
      ? (root.user as Record<string, unknown>)
      : root;

  addNames(names, user.permissions);
  addNames(names, user.roles);
  addNames(names, root.permissions);
  addNames(names, root.roles);

  return names;
}
